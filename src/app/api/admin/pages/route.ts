export const revalidate = 60;
import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod/v4'

const pageContentSchema = z.object({
  page: z.string().min(1),
  title: z.string().optional(),
  content: z.string().min(1),
})

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const page = searchParams.get('page')
    const pages = page
      ? await db.pageContent.findMany({ where: { page }, orderBy: { page: 'asc' } })
      : await db.pageContent.findMany({ orderBy: { page: 'asc' } })
    return NextResponse.json(pages)
  } catch (error) {
    console.error('Pages GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch pages' }, { status: 500 })
  }
}

/* POST and PUT both upsert on the unique `page` key, so saving the
   same page twice never hits the unique-constraint error. Title is
   optional and defaults to the page key. */
async function upsertPage(body: unknown) {
  const data = pageContentSchema.parse(body)
  const title = (data.title && data.title.trim()) || data.page
  return db.pageContent.upsert({
    where: { page: data.page },
    update: { title, content: data.content },
    create: { page: data.page, title, content: data.content },
  })
}

export async function POST(req: NextRequest) {
  try {
    const page = await upsertPage(await req.json())
    return NextResponse.json(page, { status: 201 })
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('Pages POST error:', error)
    return NextResponse.json({ error: 'Failed to save page' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const page = await upsertPage(await req.json())
    return NextResponse.json(page)
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('Pages PUT error:', error)
    return NextResponse.json({ error: 'Failed to update page' }, { status: 500 })
  }
}
