import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ message: 'Revalidation secret is not configured.' }, { status: 500 })
  }

  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 })
  }

  revalidateTag('sanity-news', 'max')
  revalidatePath('/news')

  return NextResponse.json({ revalidated: true })
}
