import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-01-28.clover',
})

// Use service role client - webhooks have no user auth cookies
function getServiceClient() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
        return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
    }

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (err) {
        console.error('Webhook signature verification failed:', err)
        return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session

        const clinicId = session.metadata?.clinic_id
        const credits = parseInt(session.metadata?.credits || '0', 10)
        const packageName = session.metadata?.package_name || 'unknown'
        const amountTotal = session.amount_total || 0

        if (!clinicId || credits <= 0) {
            console.error('Webhook missing metadata:', { clinicId, credits })
            return NextResponse.json({ error: 'Missing metadata' }, { status: 400 })
        }

        const supabase = getServiceClient()

        // Idempotency: check if this payment was already processed
        const { data: existing } = await supabase
            .from('transactions')
            .select('id')
            .eq('payment_id', session.id)
            .single()

        if (existing) {
            console.log('Payment already processed:', session.id)
            return NextResponse.json({ received: true })
        }

        // Insert transaction record
        const { error: txError } = await supabase
            .from('transactions')
            .insert({
                clinic_id: clinicId,
                amount: amountTotal,
                credits_purchased: credits,
                payment_provider: 'stripe',
                payment_id: session.id,
                status: 'completed',
            })

        if (txError) {
            console.error('Failed to insert transaction:', txError)
            return NextResponse.json({ error: 'Transaction insert failed' }, { status: 500 })
        }

        // Add credits to clinic account
        const { data: clinic } = await supabase
            .from('clinics')
            .select('credits')
            .eq('id', clinicId)
            .single()

        if (clinic) {
            const { error: creditError } = await supabase
                .from('clinics')
                .update({
                    credits: clinic.credits + credits,
                    last_purchase_plan: packageName
                })
                .eq('id', clinicId)

            if (creditError) {
                console.error('Failed to update credits:', creditError)
                return NextResponse.json({ error: 'Credit update failed' }, { status: 500 })
            }
        }

        console.log(`Payment processed: ${packageName} (${credits} credits) for clinic ${clinicId}`)
    }

    return NextResponse.json({ received: true })
}
