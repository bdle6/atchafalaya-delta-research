
function changeMap() {
    const year =
        document.getElementById("year").value;

    document.getElementById("satellite").src =
        "images/ndwi_" + year + ".png";

    document.getElementById("satellite").alt =
        "NDWI satellite imagery for " + year;
}

const map = L.map('map')
    .setView([29.48, -91.36], 11);

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

L.marker([29.51, -91.44])
    .addTo(map)
    .bindPopup("Wax Lake Delta");

L.marker([29.43, -91.28])
    .addTo(map)
    .bindPopup("Atchafalaya Delta");

const shoreline2016 = L.geoJSON(null, {
    style: {color: "orange", weight: 3}
});

const shoreline2026 = L.geoJSON(null, {
    style: {color: "red", weight: 3}
});

fetch('data/shoreline_2016.geojson')
    .then(response => response.json())
    .then(data => shoreline2016.addData(data));

fetch('data/shoreline_2026.geojson')
    .then(response => response.json())
    .then(data => shoreline2026.addData(data));

L.control.layers({}, {
    "2016 Shoreline": shoreline2016,
    "2026 Shoreline": shoreline2026
}).addTo(map);

shoreline2016.addTo(map);
shoreline2026.addTo(map);
