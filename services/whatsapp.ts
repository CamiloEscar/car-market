export function sendWhatsAppMessage(
  phoneNumber: string,
  marca: string,
  modelo: string,
  año: string,
  precio: string
) {
  // Format phone number for WhatsApp (remove special characters)
  const cleanPhone = phoneNumber.replace(/\D/g, '')
  
  // Determine country code (default to Argentina +54)
  const countryCode = cleanPhone.startsWith('54') ? cleanPhone : `54${cleanPhone}`
  
  const message = encodeURIComponent(
    `Hola, me interesa el ${marca} ${modelo} ${año} que aparece en CarMarket. ¿Cuál es el precio final? Gracias.`
  )
  
  const whatsappUrl = `https://wa.me/${countryCode}?text=${message}`
  
  window.open(whatsappUrl, '_blank')
}
