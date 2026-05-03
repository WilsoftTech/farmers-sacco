import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const membershipSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please provide a valid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  dob: z.string().optional(),
  occupation: z.string().optional(),
  address: z.string().optional(),
  reason: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = membershipSchema.safeParse(body)

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message)
      return NextResponse.json(
        { error: errors.join(', ') },
        { status: 400 }
      )
    }

    const { firstName, lastName, email, phone, dob, occupation, address, reason } = result.data

    await db.membershipApplication.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        dob: dob ?? null,
        occupation: occupation ?? null,
        address: address ?? null,
        reason: reason ?? null,
      },
    })

    return NextResponse.json(
      { success: true, message: 'Your membership application has been submitted successfully. We will review it and get back to you.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[API /membership] Error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}
