// map.js

// The #map box starts with a plain "Open in Google Maps" link. The Maps API (about
// 350 KB of Google scripts) is only requested when the box comes within ~600px of the
// screen; the link is swapped for the live map once it loads, and put back if Google
// rejects the API key.
const mapElement = document.getElementById("map");
const mapFallback = mapElement ? mapElement.innerHTML : "";

function initMap() {
  if (!mapElement) {
    return;
  }

  // Location coordinates
  var location = { lat: 14.622693966010452, lng: 121.09887887483785 };

  mapElement.replaceChildren();

  var map = new google.maps.Map(mapElement, {
    zoom: 15,
    center: location
  });

  new google.maps.Marker({
    position: location,
    map: map,
    title: "IControlTech Inc."
  });
}

// Google calls this when the key is invalid or not allowed for this site
window.gm_authFailure = function () {
  if (mapElement) {
    mapElement.innerHTML = mapFallback;
  }
};

function loadMapsApi() {
  const key = mapElement.dataset.mapsKey;
  const script = document.createElement("script");
  script.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(key) + "&callback=initMap&loading=async";
  script.async = true;
  document.head.appendChild(script);
}

if (mapElement && mapElement.dataset.mapsKey) {
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        watcher.disconnect();
        loadMapsApi();
      }
    }, { rootMargin: "600px 0px" });
    watcher.observe(mapElement);
  } else {
    loadMapsApi();
  }
}
