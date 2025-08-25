import React, { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import 'leaflet/dist/leaflet.css';

function Dashboard() {
  const [areaStatus, setAreaStatus] = useState({});
  
  useEffect(() => {
    const fetchOutages = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/OutageModel/current');
        const data = await response.json();

        // Construct { [areaId]: 'down' }
        const statusMap = {};
        data.forEach(outage => { statusMap[outage.area] = 'down'; });
        setAreaStatus(statusMap);
      } catch (error) {
        console.error('Failed to fetch outages:', error);
      }
    };
    fetchOutages();                  // Initial fetch
    const interval = setInterval(fetchOutages, 60000);  // Refresh every 1 min

    return () => clearInterval(interval);  // Cleanup interval on unmount
  }, []);

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <MapView areaStatus={areaStatus} />
      </div>
      <div style={{ flex: 1 }}>
        {/* IncidentTable (optional) */}
      </div>
    </div>
  );
}

export default Dashboard;
