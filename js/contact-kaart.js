const kaart = L.map("kaart").setView([51.25175, 4.43126], 13);


L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);


const logo = L.icon({
    iconUrl: "assets/images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});


L.marker([51.25175, 4.43126], { icon: logo, alt: "Merksem", title: "Merksem" })
    .addTo(kaart)
    .bindPopup("Merksem, omgeving Distelhoek");
