let vehiculos = [];
let vehiculosFiltrados = [];
let currentImageIndex = 0;
let currentVehiculoImages = [];

/**
 * Inicialización de la aplicación
 */
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Inicializando aplicación...');
    
    // Cargar datos desde Google Sheets
    await cargarVehiculos();
    
    // Configurar event listeners
    configurarEventListeners();
    
    // Llenar opciones de filtros inicialmente
    actualizarOpcionesFiltros();
});

/**
 * Cargar vehículos desde Google Sheets
 */
async function cargarVehiculos() {
    const loading = document.getElementById('loading');
    loading.style.display = 'flex';
    
    try {
        // Reemplazar con tu URL de Google Sheets publicada
        const spreadsheetId = CONFIG.SPREADSHEET_ID;
        const apiKey = CONFIG.GOOGLE_SHEETS_API_KEY;
        
        if (!spreadsheetId || !apiKey) {
            throw new Error('Google Sheets ID o API Key no configurados. Revisa config.js');
        }

        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Vehiculos?key=${apiKey}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Error al cargar datos: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (!data.values || data.values.length < 2) {
            throw new Error('No hay vehículos para mostrar');
        }

        // Procesar los datos (saltar encabezados)
        const encabezados = data.values[0];
        vehiculos = data.values.slice(1).map(fila => {
            return {
                fecha: fila[0] || '',
                fotos: procesarFotos(fila[1] || ''),
                marca: fila[2] || '',
                modelo: fila[3] || '',
                año: parseInt(fila[4]) || new Date().getFullYear(),
                kilometraje: fila[5] || '',
                descripcion: fila[6] || '',
                precio: parseFloat(fila[7]) || 0,
                whatsapp: fila[8] || CONFIG.DEFAULT_WHATSAPP
            };
        });

        // Validar que al menos tenemos algunos vehículos
        vehiculos = vehiculos.filter(v => v.marca && v.modelo && v.precio > 0);

        if (vehiculos.length === 0) {
            throw new Error('No hay vehículos válidos en la hoja');
        }

        console.log(`✓ ${vehiculos.length} vehículos cargados correctamente`);
        
        vehiculosFiltrados = [...vehiculos];
        mostrarVehiculos(vehiculosFiltrados);
        
    } catch (error) {
        console.error('Error al cargar vehículos:', error);
        mostrarError(error.message);
    } finally {
        loading.style.display = 'none';
    }
}

/**
 * Procesar URLs de fotos
 */
function procesarFotos(fotosString) {
    if (!fotosString) return ['/coche.jpg'];
    
    return fotosString
        .split(',')
        .map(url => url.trim())
        .filter(url => url.length > 0);
}

/**
 * Configurar event listeners
 */
function configurarEventListeners() {
    // Búsqueda
    document.getElementById('searchInput').addEventListener('input', aplicarFiltros);
    
    // Filtros
    document.getElementById('marcaFilter').addEventListener('change', aplicarFiltros);
    document.getElementById('modeloFilter').addEventListener('change', aplicarFiltros);
    document.getElementById('anioMin').addEventListener('input', aplicarFiltros);
    document.getElementById('anioMax').addEventListener('input', aplicarFiltros);
    document.getElementById('precioMin').addEventListener('input', aplicarFiltros);
    document.getElementById('precioMax').addEventListener('input', aplicarFiltros);
    document.getElementById('ordenar').addEventListener('change', ordenarVehiculos);
    
    // Botón limpiar filtros
    document.getElementById('resetFilters').addEventListener('click', limpiarFiltros);
    
    // Modal
    const modal = document.getElementById('imageModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    document.getElementById('prevImage').addEventListener('click', mostrarImagenAnterior);
    document.getElementById('nextImage').addEventListener('click', mostrarImagenSiguiente);
}

/**
 * Actualizar opciones de filtros dinámicamente
 */
function actualizarOpcionesFiltros() {
    const marcas = [...new Set(vehiculos.map(v => v.marca))].sort();
    const marcaSelect = document.getElementById('marcaFilter');
    
    marcas.forEach(marca => {
        const option = document.createElement('option');
        option.value = marca;
        option.textContent = marca;
        marcaSelect.appendChild(option);
    });
}

/**
 * Aplicar todos los filtros y búsqueda
 */
function aplicarFiltros() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const marca = document.getElementById('marcaFilter').value;
    const modelo = document.getElementById('modeloFilter').value;
    const anioMin = parseInt(document.getElementById('anioMin').value) || 0;
    const anioMax = parseInt(document.getElementById('anioMax').value) || 9999;
    const precioMin = parseFloat(document.getElementById('precioMin').value) || 0;
    const precioMax = parseFloat(document.getElementById('precioMax').value) || 999999999;

    vehiculosFiltrados = vehiculos.filter(vehiculo => {
        const matchSearch = 
            vehiculo.marca.toLowerCase().includes(searchText) ||
            vehiculo.modelo.toLowerCase().includes(searchText) ||
            vehiculo.descripcion.toLowerCase().includes(searchText);

        const matchMarca = !marca || vehiculo.marca === marca;
        const matchModelo = !modelo || vehiculo.modelo === modelo;
        const matchAnio = vehiculo.año >= anioMin && vehiculo.año <= anioMax;
        const matchPrecio = vehiculo.precio >= precioMin && vehiculo.precio <= precioMax;

        return matchSearch && matchMarca && matchModelo && matchAnio && matchPrecio;
    });

    // Actualizar opciones de modelo basado en marca seleccionada
    actualizarModelosDisponibles();

    // Aplicar ordenamiento
    ordenarVehiculos();
    
    mostrarVehiculos(vehiculosFiltrados);
}

/**
 * Actualizar modelos disponibles según marca seleccionada
 */
function actualizarModelosDisponibles() {
    const marca = document.getElementById('marcaFilter').value;
    const modeloSelect = document.getElementById('modeloFilter');
    const modeloActual = modeloSelect.value;
    
    // Limpiar opciones actuales excepto la primera
    while (modeloSelect.options.length > 1) {
        modeloSelect.remove(1);
    }

    if (!marca) return;

    const modelos = [...new Set(
        vehiculos
            .filter(v => v.marca === marca)
            .map(v => v.modelo)
    )].sort();

    modelos.forEach(modelo => {
        const option = document.createElement('option');
        option.value = modelo;
        option.textContent = modelo;
        modeloSelect.appendChild(option);
    });

    // Mantener selección si sigue siendo válida
    if (!modelos.includes(modeloActual)) {
        modeloSelect.value = '';
    }
}

/**
 * Ordenar vehículos
 */
function ordenarVehiculos() {
    const ordenar = document.getElementById('ordenar').value;

    switch(ordenar) {
        case 'reciente':
            vehiculosFiltrados.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
            break;
        case 'precio-asc':
            vehiculosFiltrados.sort((a, b) => a.precio - b.precio);
            break;
        case 'precio-desc':
            vehiculosFiltrados.sort((a, b) => b.precio - a.precio);
            break;
        case 'anio-asc':
            vehiculosFiltrados.sort((a, b) => a.año - b.año);
            break;
        case 'anio-desc':
            vehiculosFiltrados.sort((a, b) => b.año - a.año);
            break;
    }

    mostrarVehiculos(vehiculosFiltrados);
}

/**
 * Limpiar todos los filtros
 */
function limpiarFiltros() {
    document.getElementById('searchInput').value = '';
    document.getElementById('marcaFilter').value = '';
    document.getElementById('modeloFilter').value = '';
    document.getElementById('anioMin').value = '';
    document.getElementById('anioMax').value = '';
    document.getElementById('precioMin').value = '';
    document.getElementById('precioMax').value = '';
    document.getElementById('ordenar').value = 'reciente';
    
    aplicarFiltros();
}

/**
 * Mostrar vehículos en el grid
 */
function mostrarVehiculos(vehiculosParaMostrar) {
    const grid = document.getElementById('vehiculosGrid');
    const sinResultados = document.getElementById('sinResultados');

    if (vehiculosParaMostrar.length === 0) {
        grid.innerHTML = '';
        sinResultados.style.display = 'block';
        return;
    }

    sinResultados.style.display = 'none';
    grid.innerHTML = vehiculosParaMostrar.map((vehiculo, index) => {
        const primeraFoto = vehiculo.fotos[0] || '/coche.jpg';
        const precioFormato = new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(vehiculo.precio);

        return `
            <div class="vehiculo-card">
                <img 
                    src="${primeraFoto}" 
                    alt="${vehiculo.marca} ${vehiculo.modelo}"
                    class="vehiculo-image"
                    onclick="abrirGaleria(${index})"
                >
                <div class="vehiculo-content">
                    <div class="vehiculo-header">
                        <h3 class="vehiculo-titulo">${vehiculo.marca} ${vehiculo.modelo}</h3>
                        <span class="vehiculo-precio">${precioFormato}</span>
                    </div>
                    <div class="vehiculo-info">
                        <div class="info-item-small">
                            <strong>Año:</strong>
                            ${vehiculo.año}
                        </div>
                        <div class="info-item-small">
                            <strong>KM:</strong>
                            ${vehiculo.kilometraje}
                        </div>
                    </div>
                    <p class="vehiculo-descripcion">${vehiculo.descripcion}</p>
                    <div class="vehiculo-acciones">
                        <button 
                            class="btn btn-primary btn-contactar"
                            onclick="contactarPorWhatsApp(${index})"
                        >
                            💬 Contactar
                        </button>
                        ${vehiculo.fotos.length > 1 ? `
                            <button 
                                class="btn-galeria"
                                onclick="abrirGaleria(${index})"
                                title="Ver galería"
                            >
                                🖼️
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Abrir galería de imágenes
 */
function abrirGaleria(vehiculoIndex) {
    const vehiculo = vehiculosFiltrados[vehiculoIndex];
    currentVehiculoImages = vehiculo.fotos;
    currentImageIndex = 0;
    
    const modal = document.getElementById('imageModal');
    modal.style.display = 'block';
    
    mostrarImagenActual();
}

/**
 * Mostrar imagen actual en el modal
 */
function mostrarImagenActual() {
    const modal = document.getElementById('imageModal');
    const imgElement = document.getElementById('modalImage');
    const counter = document.getElementById('imageCounter');
    
    imgElement.src = currentVehiculoImages[currentImageIndex];
    counter.textContent = `${currentImageIndex + 1} / ${currentVehiculoImages.length}`;
}

/**
 * Mostrar imagen anterior
 */
function mostrarImagenAnterior() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        mostrarImagenActual();
    }
}

/**
 * Mostrar imagen siguiente
 */
function mostrarImagenSiguiente() {
    if (currentImageIndex < currentVehiculoImages.length - 1) {
        currentImageIndex++;
        mostrarImagenActual();
    }
}

/**
 * Contactar por WhatsApp
 */
function contactarPorWhatsApp(vehiculoIndex) {
    const vehiculo = vehiculosFiltrados[vehiculoIndex];
    const numeroWhatsApp = vehiculo.whatsapp.replace(/\D/g, '');
    
    const mensaje = `Hola, me interesa el ${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.año} publicado en AutoVenta. ¿Está disponible?`;
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
    
    window.open(urlWhatsApp, '_blank');
}

/**
 * Mostrar error
 */
function mostrarError(mensaje) {
    const grid = document.getElementById('vehiculosGrid');
    grid.innerHTML = `
        <div class="sin-resultados" style="grid-column: 1 / -1;">
            <p style="color: var(--error-color); font-weight: bold;">⚠️ Error: ${mensaje}</p>
            <p style="margin-top: 0.5rem;">Por favor, verifica tu configuración en <strong>config.js</strong></p>
        </div>
    `;
}
