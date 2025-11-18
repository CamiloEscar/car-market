import { Car, ParsedRow, Seller } from '@/types/car'

const GOOGLE_SHEETS_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL || ''

export async function fetchCarsFromSheets(): Promise<Car[]> {
  if (!GOOGLE_SHEETS_URL) {
    console.warn('NEXT_PUBLIC_GOOGLE_SHEETS_URL not configured. No demo data available.')
    return []
  }

  try {
    const response = await fetch(GOOGLE_SHEETS_URL)
    const csv = await response.text()
    return parseCSV(csv)
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error)
    return []
  }
}

function parseCSV(csv: string): Car[] {
  const lines = csv.trim().split('\n')
  if (lines.length < 2) return []

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase())

  const cars: Car[] = []
  let localId = 1

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i])
    if (values.length < headers.length) continue

    const row: ParsedRow = {}
    headers.forEach((header, idx) => {
      row[header] = values[idx]
    })

    const fotos = (row['fotos'] || '')
      .split(',')
      .map(f => f.trim())
      .filter(f => f)

    const seller: Seller = {
      nombre: row['nombre'] || '',
      foto: row['foto'] || '',
      telefono: row['telefono'] || '',
    }

    if (fotos.length > 0) {
      cars.push({
        id: row['id'] || `car-${localId}`,
        fecha_publicacion: new Date().toISOString(),
        fotos,
        marca: row['marca'] || '',
        modelo: row['modelo'] || '',
        año: row['año'] || '',
        kilometraje: row['kilometraje'] || '0',
        descripcion: row['descripcion'] || '',
        precio: row['precio'] || '0',
        numero_whatsapp: row['numero_whatsapp'] || '',
        combustible: row['combustible'] || '',
        color: row['color'] || '',
        transmision: row['transmision'] || '',
        motor: row['motor'] || '',
        vendedor: seller
      })
      localId++
    }
  }

  return cars
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let insideQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const nextChar = line[i + 1]

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        current += '"'
        i++ 
      } else {
        insideQuotes = !insideQuotes
      }
    } else if (char === ',' && !insideQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }

  result.push(current.trim())
  return result
}
