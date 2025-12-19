// Ubicación de tu negocio
const negocioLat = 40.4168;
const negocioLng = -3.7038;
const negocioTitulo = "Mi Empresa";

// Inicializar mapa
const map = L.map('mapa').setView([negocioLat, negocioLng], 15);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marcador del negocio
L.marker([negocioLat, negocioLng])
    .addTo(map)
    .bindPopup(negocioTitulo)
    .openPopup();

// Botón calcular ruta
document.getElementById('btn-ruta').addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización.");
        return;
    }
    navigator.geolocation.getCurrentPosition(pos => {
        const userLat = pos.coords.latitude;
        const userLng = pos.coords.longitude;

        // Marcador usuario
        L.marker([userLat, userLng])
            .addTo(map)
            .bindPopup("Tu ubicación")
            .openPopup();

        // Línea de ruta
        const ruta = L.polyline([
            [userLat, userLng],
            [negocioLat, negocioLng]
        ], { color: '#004080', weight: 4 }).addTo(map);

        map.fitBounds(ruta.getBounds());
    }, () => alert("No se pudo obtener tu ubicación."));
});