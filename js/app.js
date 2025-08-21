let map = L.map('map').setView([0,0],2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: '&copy; openStreetMap contributors'
}).addTo(map);

const customIcon = L.icon({
    iconUrl: '/images/icon-location.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0,-40]
})

let marker = L.marker([0,0], {icon: customIcon}).addTo(map);


async function fetchData(ipAddress){

    const apiKey = "at_u3aP7RXQR1fd8IbfHTFCU90DjsiPG";
    const apiUrl = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${ipAddress}`;

    try{
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data;
    }catch(err){
        console.log(err);
    }
}

async function displayData(){
    const ipAddressEl = document.getElementById('ipAddress');
    const countryEl = document.getElementById('country');
    const regionEl = document.getElementById('region');
    const timeZoneEl = document.getElementById('timezone');
    const ispEl = document.getElementById('isp');

    const ip = document.getElementById('search').value;
    const data = await fetchData(ip);
    console.log(data);

    if(data){
        ipAddressEl.textContent = data.ip;
        countryEl.textContent = data.location.country;
        regionEl.textContent = data.location.region;
        timeZoneEl.textContent = data.location.timezone;
        ispEl.textContent = data.isp;

        const {lat, lng} = data.location;
        map.setView([lat, lng],13);
        marker.setLatLng([lat, lng]);
    }
}