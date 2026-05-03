import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const loanApplicationSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please provide a valid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  loanType: z.string().min(1, 'Loan type is required'),
  amount: z.string().min(1, 'Loan amount is required'),
  purpose: z.string().min(1, 'Loan purpose is required'),
  employmentStatus: z.string().optional(),
  monthlyIncome: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = loanApplicationSchema.safeParse(body)

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message)
      return NextResponse.json(
        { error: errors.join(', ') },
        { status: 400 }
      )
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      loanType,
      amount,
      purpose,
      employmentStatus,
      monthlyIncome,
    } = result.data

    await db.loanApplication.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        loanType,
        amount,
        purpose,
        employmentStatus: employmentStatus ?? null,
        monthlyIncome: monthlyIncome ?? null,
      },
    })

    return NextResponse.json(
      { success: true, message: 'Your loan application has been submitted successfully. We will review it and contact you soon.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[API /loan-application] Error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}
