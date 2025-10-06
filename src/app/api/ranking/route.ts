import { NextResponse } from 'next/server'

export async function GET(req: Request){
  const { searchParams } = new URL(req.url)
  const value = searchParams.get('mile_value') || '0'
  const url = `https://api.milhaspix.com/simulate-ranking?mile_value=${value}`
  const res = await fetch(url, { next: { revalidate: 0 } })
  const data = await res.json().catch(()=>([]))
  return NextResponse.json(data, { status: res.status })
}
