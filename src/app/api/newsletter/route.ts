import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const newsletterSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = newsletterSchema.safeParse(body)

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message)
      return NextResponse.json(
        { error: errors.join(', ') },
        { status: 400 }
      )
    }

    const { email } = result.data

    const existing = await db.newsletterSubscriber.findUnique({
      where: { email },
    })

    if (existing) {
      return NextResponse.json(
        { success: true, message: 'You are already subscribed to our newsletter.' },
        { status: 200 }
      )
    }

    await db.newsletterSubscriber.create({
      data: { email },
    })

    return NextResponse.json(
      { success: true, message: 'Thank you for subscribing to our newsletter!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[API /newsletter] Error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}
