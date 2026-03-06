var map = L.map('map').setView([48, 8], 4);
var geojson;

// mapa base
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
 attribution: '&copy; OpenStreetMap & Carto'
}).addTo(map);


// icono universidad
const uniIcon = L.icon({
 iconUrl:"https://cdn-icons-png.flaticon.com/512/684/684908.png",
 iconSize:[22,22]
});


// países Erasmus
const erasmusCountries = {

 "Germany": { label:"ALEMANIA", color:"#ff4d4d" },
 "France": { label:"FRANCIA", color:"#4da6ff" },
 "Italy": { label:"ITALIA", color:"#4dff88" },
 "Austria": { label:"AUSTRIA", color:"#ff9966" },
 "Belgium": { label:"BÉLGICA", color:"#ffd24d" },
 "Switzerland": { label:"SUIZA", color:"#ff6666" },
 "Bulgaria": { label:"BULGARIA", color:"#66cc66" },
 "Czechia": { label:"REPÚBLICA CHECA", color:"#cc66ff" },
 "Greece": { label:"GRECIA", color:"#6699ff" },
 "Croatia": { label:"CROACIA", color:"#ff9933" },
 "Hungary": { label:"HUNGRÍA", color:"#33cccc" },
 "Ireland": { label:"IRLANDA", color:"#00cc99" },
 "Norway": { label:"NORUEGA", color:"#666699" },
 "Netherlands": { label:"HOLANDA", color:"#ff6600" },
 "Portugal": { label:"PORTUGAL", color:"#cc3333" },
 "Poland": { label:"POLONIA", color:"#ff66cc" },
 "Romania": { label:"RUMANÍA", color:"#ffcc33" },
 "Serbia": { label:"SERBIA", color:"#9966cc" },
 "Sweden": { label:"SUECIA", color:"#3366cc" },
 "Finland": { label:"FINLANDIA", color:"#3399ff" },
 "Slovenia": { label:"ESLOVENIA", color:"#33cc66" },
 "Slovakia": { label:"ESLOVAQUIA", color:"#9966ff" }

};


// color del país
function getColor(country){

 if(erasmusCountries[country]){
  return erasmusCountries[country].color;
 }

 return "transparent";
}


// estilo países
function style(feature){

 const country = feature.properties.name;

 return {
  fillColor: getColor(country),
  weight: 1,
  opacity: 1,
  color: "#999",
  fillOpacity: erasmusCountries[country] ? 0.7 : 0
 };

}


// hover
function highlightFeature(e){

 var layer = e.target;

 layer.setStyle({
  weight:3,
  color:"#333",
  fillOpacity:1
 });

 layer.bringToFront();

}


// reset hover
function resetHighlight(e){
 geojson.resetStyle(e.target);
}


// interacción países
function onEachFeature(feature, layer){

 const country = feature.properties.name;

 if(erasmusCountries[country]){

  const data = erasmusCountries[country];

  layer.on({
   mouseover: highlightFeature,
   mouseout: resetHighlight
  });

  layer.bindTooltip(
   data.label,
   {
    permanent:true,
    direction:"center",
    className:"country-label"
   }
  );

 }

}


// cargar países
fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson")
.then(res => res.json())
.then(data => {

 geojson = L.geoJSON(data,{
  style: style,
  onEachFeature: onEachFeature
 }).addTo(map);

});


// añadir universidades
universities.forEach(u => {

 L.marker([u.lat,u.lon],{icon:uniIcon})
 .addTo(map)

.bindTooltip(
 `${u.university}`,
 {
  direction:"top",
  offset:[0,-12],
  opacity:0.9,
  className:"uni-tooltip"
 }
)

 .bindPopup(`
<div class="uni-popup">

<div class="uni-title">${u.university}</div>

<div class="uni-location">
${u.city}, ${u.country}
</div>

<div class="uni-buttons">

<a href="${u.website}" target="_blank" class="uni-btn web">
🌐 Web universidad
</a>

<a href="${u.experience}" target="_blank" class="uni-btn exp">
📖 Experiencia ETSIT
</a>

</div>

</div>
`);
});