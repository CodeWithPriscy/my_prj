import React, { useRef, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import tamilNaduGeoJson from '../data/tamilnadu.json';
import 'leaflet/dist/leaflet.css';

const TN_CENTER = [11.0, 78.0];
const MAP_ZOOM = 7;

function MapView({ areaStatus = {} }) {
  const geoJsonRef = useRef();

  // Style function with console log for debugging
  const style = (feature) => {
    const id = feature.properties['@id'];
    const status = areaStatus[id] || 'up';
    console.log(`Feature ${id} status: ${status}`);
    return {
      fillColor: status === 'down' ? 'red' : 'green',
      fillOpacity: 0.65,
      color: '#333',
      weight: 1,
    };
  };

  useEffect(() => {
    if (geoJsonRef.current) {
      geoJsonRef.current.clearLayers();
      geoJsonRef.current.addData(tamilNaduGeoJson);
    }
  }, [areaStatus]);

  const onEachFeature = (feature, layer) => {
    const id = feature.properties['@id'] || 'Unknown Area';
    layer.bindPopup(`Area ID: ${id}`);
  };

  return (
    <div style={{ height: '500px', width: '100%' }}>
      <MapContainer center={TN_CENTER} zoom={MAP_ZOOM} style={{ height: '100%', width: '100%' }} minZoom={7} maxBounds={[[8, 76], [14, 81]]}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <GeoJSON data={tamilNaduGeoJson} style={style} onEachFeature={onEachFeature} ref={geoJsonRef} />
      </MapContainer>
    </div>
  );
}

export default MapView;
