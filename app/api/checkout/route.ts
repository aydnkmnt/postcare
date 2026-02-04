import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'
import { CREDIT_PACKAGES, type PackageKey } from '@/lib/pricing'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-01-28.clover',
})

export async function POST(request: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Get clinic for this user
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id, clinic_name, email, credits')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Clinic not found' }, { status: 404 })
        }

        const currentCredits = clinic.credits || 0
        const CREDIT_LIMIT = 400

        const body = await request.json()
        const packageKey = body.package as PackageKey

        if (!packageKey || !CREDIT_PACKAGES[packageKey]) {
            return NextResponse.json({ error: 'Invalid package' }, { status: 400 })
        }

        const pkg = CREDIT_PACKAGES[packageKey]
        const newTotal = currentCredits + pkg.credits

        // Enforce 400 credit maximum
        if (currentCredits >= CREDIT_LIMIT) {
            return NextResponse.json({
                error: 'Credit limit reached',
                message: 'You have reached the maximum credit limit of 400. Please use your existing credits before purchasing more.',
                currentCredits,
                limit: CREDIT_LIMIT
            }, { status: 400 })
        }

        if (newTotal > CREDIT_LIMIT) {
            const maxPurchasable = CREDIT_LIMIT - currentCredits
            return NextResponse.json({
                error: 'Purchase exceeds credit limit',
                message: `You currently have ${currentCredits} credits. This purchase would give you ${newTotal} credits, exceeding the ${CREDIT_LIMIT} credit limit. You can purchase up to ${maxPurchasable} more credits.`,
                currentCredits,
                requestedCredits: pkg.credits,
                maxPurchasable,
                limit: CREDIT_LIMIT
            }, { status: 400 })
        }
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            customer_email: clinic.email,
            billing_address_collection: 'required',
            customer_creation: 'always',
            tax_id_collection: {
                enabled: true,
            },
            line_items: [{
                price_data: {
                    currency: 'usd',
                    unit_amount: pkg.priceInCents,
                    product_data: {
                        name: `${pkg.name} - ${pkg.credits} Credits`,
                        description: `${pkg.credits} post-care link credits for ${clinic.clinic_name}`,
                    },
                },
                quantity: 1,
            }],
            metadata: {
                clinic_id: clinic.id,
                clinic_name: clinic.clinic_name,
                credits: String(pkg.credits),
                package_name: packageKey,
            },
            invoice_creation: {
                enabled: true,
                invoice_data: {
                    description: `${pkg.name} Package - ${pkg.credits} Credits`,
                    metadata: {
                        clinic_id: clinic.id,
                        clinic_name: clinic.clinic_name,
                    },
                },
            },
            success_url: `${appUrl}/clinic?payment=success`,
            cancel_url: `${appUrl}/clinic?payment=cancelled`,
        })

        return NextResponse.json({ url: session.url })
    } catch (error) {
        console.error('Checkout error:', error)
        return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
    }
}
