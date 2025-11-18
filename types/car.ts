export interface Car {
  id: string
  fecha_publicacion: string
  fotos: string[]
  marca: string
  modelo: string
  año: string
  kilometraje: string
  descripcion: string
  precio: string
  numero_whatsapp: string
  combustible?: string
  color?: string
  transmision?: string
  motor?: string
  vendedor?: Seller
}

export interface Seller {
  nombre: string
  foto?: string
  verificado?: boolean
  telefono?: string
  ubicacion?: string
  rating?: number
  anuncios_activos?: number
}

export interface ParsedRow {
  [key: string]: string
}
