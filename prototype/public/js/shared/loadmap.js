export function loadMap() {
  const coordinates = [37.98157546994443, 23.735813543603744];
  const map = L.map("map").setView(coordinates, 13);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  const marker = L.marker(coordinates).addTo(map);
}
// CODE SNIPPET SOURCES
// https://leafletjs.com/examples/quick-start/
