// de kaart: [breedtegraad, lengtegraad], zoomniveau
const kaart = L.map("kaart").setView([51.25175, 4.43126], 15);

// de kaartstukjes van OpenStreetMap, met de verplichte bronvermelding
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// een speld op een openbare plek in de buurt, geen thuisadres
L.marker([51.25175, 4.43126])
    .addTo(kaart)
    .bindPopup("Merksem, omgeving Distelhoek");
