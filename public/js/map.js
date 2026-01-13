 //code takes from mapbox site
 mapboxgl.accessToken = window.mapToken;

    const map = new mapboxgl.Map({
        container: 'map', // container ID
        center: window.listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    })
    console.log(window.listing.coordinates);
    const marker = new mapboxgl.Marker({ color: "red"})
        .setLngLat(window.listing.geometry.coordinates)
        .setPopup(new mapboxgl.Popup({offset: 25})
    
    .setHTML(`<h4>${window.listing.location}</h4><p>Exact Location will be provided after booking`)) //listing.geometry.coordinates
        .addTo(map);    