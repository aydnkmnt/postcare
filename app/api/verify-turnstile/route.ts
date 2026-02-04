import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const { token } = await request.json()

        if (!token) {
            return NextResponse.json({ success: false, error: 'Missing token' }, { status: 400 })
        }

        const secretKey = process.env.TURNSTILE_SECRET_KEY
        if (!secretKey) {
            console.error('TURNSTILE_SECRET_KEY not configured')
            return NextResponse.json({ success: false, error: 'Server configuration error' }, { status: 500 })
        }

        const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                secret: secretKey,
                response: token,
            }),
        })

        const data = await response.json()

        if (data.success) {
            return NextResponse.json({ success: true })
        }

        return NextResponse.json({ success: false, error: 'Verification failed' }, { status: 403 })
    } catch (error) {
        console.error('Turnstile verification error:', error)
        return NextResponse.json({ success: false, error: 'Verification error' }, { status: 500 })
    }
}
