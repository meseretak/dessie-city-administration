import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

/* ─── POST: citizen submits a message to the mayor ─── */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fullName, email, phone, kebele, category, subject, message, isAnonymous } = body

    if (!isAnonymous && (!fullName || fullName.length < 2))
      return NextResponse.json({ success: false, error: 'Full name is required.' }, { status: 400 })
    if (!email || !email.includes('@'))
      return NextResponse.json({ success: false, error: 'Valid email is required.' }, { status: 400 })
    if (!subject || subject.length < 3)
      return NextResponse.json({ success: false, error: 'Subject is required.' }, { status: 400 })
    if (!message || message.length < 10)
      return NextResponse.json({ success: false, error: 'Message must be at least 10 characters.' }, { status: 400 })

    const record = await db.mayorMessage.create({
      data: {
        fullName:    isAnonymous ? 'Anonymous Citizen' : String(fullName).substring(0, 100),
        email:       String(email).substring(0, 200),
        phone:       phone   ? String(phone).substring(0, 20)   : null,
        kebele:      kebele  ? String(kebele).substring(0, 100) : null,
        category:    category ? String(category).substring(0, 50) : 'General',
        subject:     String(subject).substring(0, 300),
        message:     String(message).substring(0, 3000),
        isAnonymous: Boolean(isAnonymous),
        status:      'unread',
        priority:    'normal',
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Your message has been delivered to the Mayor\'s office.',
      id: record.id,
    })
  } catch (err) {
    console.error('Mayor message error:', err)
    return NextResponse.json({ success: false, error: 'Failed to send. Please try again.' }, { status: 500 })
  }
}

/* ─── GET: admin fetches all messages ─── */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status   = searchParams.get('status')
    const priority = searchParams.get('priority')
    const page     = parseInt(searchParams.get('page') || '1')
    const limit    = parseInt(searchParams.get('limit') || '20')

    const where: any = {}
    if (status)   where.status   = status
    if (priority) where.priority = priority

    const [messages, total] = await Promise.all([
      db.mayorMessage.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip:  (page - 1) * limit,
        take:  limit,
      }),
      db.mayorMessage.count({ where }),
    ])

    return NextResponse.json({ success: true, data: messages, total, page, limit })
  } catch (err) {
    console.error('Mayor messages fetch error:', err)
    return NextResponse.json({ success: false, error: 'Failed to fetch messages.' }, { status: 500 })
  }
}

/* ─── PATCH: admin marks message read / responds ─── */
export async function PATCH(req: NextRequest) {
  try {
    const { id, status, response, priority } = await req.json()
    if (!id) return NextResponse.json({ success: false, error: 'ID required.' }, { status: 400 })

    const data: any = {}
    if (status)   data.status = status
    if (priority) data.priority = priority
    if (response !== undefined) {
      data.response    = response
      data.respondedAt = new Date()
      data.status      = 'responded'
    }

    const updated = await db.mayorMessage.update({ where: { id }, data })
    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Mayor message update error:', err)
    return NextResponse.json({ success: false, error: 'Failed to update.' }, { status: 500 })
  }
}
