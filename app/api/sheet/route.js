import { NextResponse } from 'next/server'
import Papa from 'papaparse'

export async function GET() {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL
  const res = await fetch(url)
  const csv = await res.text()

  // Parsear CSV correctamente
  const parsed = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
  })

  return NextResponse.json(parsed.data)
}