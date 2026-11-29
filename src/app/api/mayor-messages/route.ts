import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

/* ─────────────────────────────────────────────────────────────────
   Mayor Messages API
   Primary:  tries db.mayorMessage (exists after prisma db push)
   Fallback: stores in ContactMessage with [MAYOR] prefix so it
             works immediately on the live Vercel DB without migration
   ───────────────────────────────────────────────────────────────── */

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

    const senderName = isAnonymous ? 'Anonymous Citizen' : String(fullName).substring(0, 100)
    const cat        = category ? String(category).substring(0, 50) : 'General'
    const sub        = String(subject).substring(0, 300)
    const msg        = String(message).substring(0, 3000)

    // ── Try MayorMessage table first ──
    try {
      const record = await (db as any).mayorMessage.create({
        data: {
          fullName:    senderName,
          email:       String(email).substring(0, 200),
          phone:       phone  ? String(phone).substring(0, 20)   : null,
          kebele:      kebele ? String(kebele).substring(0, 100) : null,
          category:    cat,
          subject:     sub,
          message:     msg,
          isAnonymous: Boolean(isAnonymous),
          status:      'unread',
          priority:    'normal',
        },
      })
      return NextResponse.json({
        success: true,
        message: "Your message has been delivered to the Mayor's office.",
        id: record.id,
      })
    } catch {
      // MayorMessage table not migrated yet — fall back to ContactMessage
    }

    // ── Fallback: store in ContactMessage ──
    const extra = kebele ? ` | Kebele: ${kebele}` : ''
    const record = await db.contactMessage.create({
      data: {
        name:    senderName,
        email:   String(email).substring(0, 200),
        subject: `[MAYOR MSG][${cat}] ${sub}`,
        message: `${msg}${phone ? `\n\nPhone: ${phone}` : ''}${extra}`,
        status:  'unread',
      },
    })

    return NextResponse.json({
      success: true,
      message: "Your message has been delivered to the Mayor's office.",
      id: record.id,
    })
  } catch (err) {
    console.error('Mayor message error:', err)
    return NextResponse.json({ success: false, error: 'Failed to send. Please try again.' }, { status: 500 })
  }
}

/* ─── GET: admin fetches messages ─── */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const page   = parseInt(searchParams.get('page') || '1')
    const limit  = parseInt(searchParams.get('limit') || '20')

    // ── Try MayorMessage table first ──
    try {
      const where: any = {}
      if (status) where.status = status

      const [messages, total] = await Promise.all([
        (db as any).mayorMessage.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip:  (page - 1) * limit,
          take:  limit,
        }),
        (db as any).mayorMessage.count({ where }),
      ])
      return NextResponse.json({ success: true, data: messages, total, page, limit })
    } catch {
      // MayorMessage table not migrated yet — fall back to ContactMessage
    }

    // ── Fallback: read from ContactMessage where subject starts with [MAYOR ──
    const where: any = { subject: { startsWith: '[MAYOR MSG]' } }
    if (status) where.status = status

    const [messages, total] = await Promise.all([
      db.contactMessage.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip:  (page - 1) * limit,
        take:  limit,
      }),
      db.contactMessage.count({ where }),
    ])

    // Reshape to match MayorMessage shape for the admin UI
    const shaped = messages.map((m: any) => ({
      id:          m.id,
      fullName:    m.name,
      email:       m.email,
      phone:       null,
      kebele:      null,
      category:    m.subject.match(/\[([^\]]+)\]\s/)?.[1] || 'General',
      subject:     m.subject.replace(/^\[MAYOR MSG\]\[[^\]]+\]\s/, ''),
      message:     m.message,
      isAnonymous: m.name === 'Anonymous Citizen',
      status:      m.status,
      response:    null,
      respondedAt: null,
      priority:    'normal',
      createdAt:   m.createdAt,
    }))

    return NextResponse.json({ success: true, data: shaped, total, page, limit })
  } catch (err) {
    console.error('Mayor messages fetch error:', err)
    return NextResponse.json({ success: false, data: [], total: 0 })
  }
}

/* ─── PATCH: admin marks message read / responds ─── */
export async function PATCH(req: NextRequest) {
  try {
    const { id, status, response, priority } = await req.json()
    if (!id) return NextResponse.json({ success: false, error: 'ID required.' }, { status: 400 })

    // ── Try MayorMessage table first ──
    try {
      const data: any = {}
      if (status)   data.status = status
      if (priority) data.priority = priority
      if (response !== undefined) {
        data.response    = response
        data.respondedAt = new Date()
        data.status      = 'responded'
      }
      const updated = await (db as any).mayorMessage.update({ where: { id }, data })
      return NextResponse.json({ success: true, data: updated })
    } catch {
      // Fall back to ContactMessage
    }

    // ── Fallback: update ContactMessage status ──
    const data: any = {}
    if (status) data.status = status === 'responded' ? 'read' : status
    await db.contactMessage.update({ where: { id }, data })
    return NextResponse.json({ success: true, data: { id, status } })
  } catch (err) {
    console.error('Mayor message update error:', err)
    return NextResponse.json({ success: false, error: 'Failed to update.' }, { status: 500 })
  }
}
