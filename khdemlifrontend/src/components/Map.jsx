import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: iconUrl,
    iconRetinaUrl: iconRetinaUrl,
    shadowUrl: shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Utility to extract lat/lng from various map URL formats
const parseLocationUrl = (url) => {
  try {
    if (url.includes('q=')) {
      const match = url.match(/q=([-.\d]+),([-.\d]+)/);
      if (match) return [parseFloat(match[1]), parseFloat(match[2])];
    }
    if (url.includes('@')) {
      const match = url.match(/@([-.\d]+),([-.\d]+)/);
      if (match) return [parseFloat(match[1]), parseFloat(match[2])];
    }
  } catch (err) {
    console.error("Error parsing URL", url);
  }
  return null;
};

function Map() {
  // Current state: Array of location links directly representing artisan locations
  // We will develop this to automatically fetch from backend later.
  const [locationsUrls, setLocationsUrls] = useState([
    "https://maps.google.com/maps?q=27.122134,-13.182293",
    "https://maps.google.com/maps?q=27.14000,-13.190000",
    "https://maps.google.com/maps?q=27.115000,-13.170000"
  ]);

  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    const parsedMarkers = locationsUrls.map((url, index) => {
      const coords = parseLocationUrl(url);
      if (coords) {
        return {
          id: index,
          position: coords,
          title: `Professional Artisan ${index + 1}`
        };
      }
      return null;
    }).filter(Boolean);
    
    setMarkers(parsedMarkers);
  }, [locationsUrls]);

  // Center on Laayoune or first marker
  const center = markers.length > 0 ? markers[0].position : [27.122134, -13.182293];

  return (
    <section id="map" className="relative py-24 bg-white overflow-hidden" id="location">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 opacity-5 transform -rotate-45 -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-indigo-600 opacity-5 transform rotate-12 translate-x-40 translate-y-40"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fadeInUp">
          <span className="inline-block py-1 px-4 border-2 border-blue-600 text-sm font-bold text-blue-600 uppercase tracking-widest mb-6">
            Find Professionals
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 uppercase">
            Artisans <span className="relative inline-flex">
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 blur-xl opacity-20"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Near You</span>
            </span>
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            Explore the map below to discover highly skilled artisans currently available in your region.
          </p>
        </div>

        <div className="relative group mx-auto max-w-5xl animate-fadeInUp flex justify-center" style={{ animationDelay: '200ms' }}>
          {/* Decorative frame */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 transform rotate-1 rounded-none opacity-50 group-hover:rotate-2 transition-transform duration-500"></div>
          <div className="absolute -inset-4 bg-gradient-to-l from-blue-200/50 to-indigo-200/50 transform -rotate-1 rounded-none opacity-50 group-hover:-rotate-2 transition-transform duration-500"></div>
          
          <div className="relative w-full bg-white border border-gray-200 shadow-xl overflow-hidden group-hover:border-blue-500 transition-colors duration-500 p-2 md:p-4">
            <div className="absolute top-6 left-6 z-[1000] bg-white/95 backdrop-blur-md px-5 py-4 border border-gray-200 shadow-lg flex items-center gap-4 rounded-none group-hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 rounded-none transform group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-base uppercase tracking-wider">Artisan Network</h4>
                <p className="text-sm text-blue-600 font-bold uppercase tracking-wide">{markers.length} Locations Found</p>
              </div>
            </div>
            
            <div className="relative w-full h-[500px] bg-gray-100 border border-gray-100 overflow-hidden z-10">
              {typeof window !== 'undefined' && (
                <MapContainer 
                  center={center} 
                  zoom={12} 
                  scrollWheelZoom={false}
                  zoomControl={false}
                  style={{ height: '100%', width: '100%', zIndex: 10 }}
                >
                  <ZoomControl position="bottomright" />
                  <TileLayer
                    attribution="&copy; Google Maps Satellite"
                    url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                    maxZoom={20}
                  />
                  {markers.map((marker) => (
                    <Marker key={marker.id} position={marker.position}>
                      <Popup>
                        <div className="text-center font-bold text-gray-900">
                          {marker.title}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Map;