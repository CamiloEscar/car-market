const CONFIG = {
    // Google Sheets Configuration
    // Reemplaza con el ID de tu Google Sheet
    // Para obtener el ID: https://docs.google.com/spreadsheets/d/{ID}/...
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID_HERE',
    
    // Google Sheets API Key
    // Obtén tu API Key en: https://console.cloud.google.com
    GOOGLE_SHEETS_API_KEY: 'YOUR_API_KEY_HERE',
    
    // WhatsApp por defecto si no está en la hoja
    DEFAULT_WHATSAPP: '+1-555-123-4567',
    
    // Nombres de las hojas (asegúrate que coincidan)
    SHEET_NAME: 'Vehiculos'
};

// Validar configuración
window.addEventListener('DOMContentLoaded', () => {
    if (CONFIG.SPREADSHEET_ID === 'YOUR_SPREADSHEET_ID_HERE' || 
        CONFIG.GOOGLE_SHEETS_API_KEY === 'YOUR_API_KEY_HERE') {
        console.warn(
            '%c⚠️ ATENCIÓN: Configuración incompleta',
            'color: orange; font-weight: bold; font-size: 14px'
        );
        console.log(
            '%cDebes configurar SPREADSHEET_ID y GOOGLE_SHEETS_API_KEY en config.js',
            'color: orange; font-size: 12px'
        );
    }
});
