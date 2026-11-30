export const revalidate = 60;
import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const settings = category
      ? await db.siteSetting.findMany({ where: { category } })
      : await db.siteSetting.findMany()
    return NextResponse.json(settings)
  } catch (error) {
    console.error('SiteSettings GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch site settings' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { key, value, category } = body

    if (!key || typeof key !== 'string' || key.trim().length === 0)
      return NextResponse.json({ error: 'key is required' }, { status: 400 })
    if (value === undefined || value === null)
      return NextResponse.json({ error: 'value is required' }, { status: 400 })

    const cat = category || 'general'
    const val = String(value)

    // Use native Prisma upsert — avoids race conditions
    const setting = await db.siteSetting.upsert({
      where:  { key: key.trim() },
      update: { value: val, category: cat },
      create: { key: key.trim(), value: val, category: cat },
    })

    return NextResponse.json(setting)
  } catch (error) {
    console.error('SiteSettings PUT error:', error)
    return NextResponse.json({ error: 'Failed to save setting' }, { status: 500 })
  }
}

/* Support saving multiple settings at once */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Single setting
    if (body.key) {
      const { key, value, category } = body
      const val = String(value ?? '')
      const cat = category || 'general'
      const setting = await db.siteSetting.upsert({
        where:  { key: key.trim() },
        update: { value: val, category: cat },
        create: { key: key.trim(), value: val, category: cat },
      })
      return NextResponse.json(setting)
    }

    // Batch: array of { key, value, category }
    if (Array.isArray(body)) {
      const results = await Promise.all(
        body.map(({ key, value, category }: any) =>
          db.siteSetting.upsert({
            where:  { key: key.trim() },
            update: { value: String(value ?? ''), category: category || 'general' },
            create: { key: key.trim(), value: String(value ?? ''), category: category || 'general' },
          })
        )
      )
      return NextResponse.json(results)
    }

    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  } catch (error) {
    console.error('SiteSettings POST error:', error)
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 })
  }
}
