import { MapContainer, TileLayer, CircleMarker, Popup, useMap, Polyline, Marker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useMemo } from 'react';

// Fix for default Leaflet icon connection issues
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import L from 'leaflet';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const InventoryMap = ({ regions, inventory, droneRoute, isCrisisMode }) => {
  const center = [20.5937, 78.9629]; // India Center

  const regionData = useMemo(() => {
    // If we have filtered inventory (from parent), we only show regions that have relevant items
    // Or we show all regions but color them gray if no data matches?
    // Let's stick to the color coding logic.
    return regions.map(region => {
      const regionInventory = inventory.filter(i => i.region_id === region.id);
      
      let status = 'healthy';
      let color = '#22c55e'; // Green

      if (regionInventory.length === 0) {
        status = 'no-data';
        color = '#64748b'; // Slate 500
      } else {
        const criticalEmpty = regionInventory.some(i => i.current_stock < 10);
        const criticalLow = regionInventory.some(i => i.current_stock < 50);

        if (criticalEmpty) {
          status = 'critical';
          color = '#ef4444'; // Red
        } else if (criticalLow) {
          status = 'warning';
          color = '#eab308'; // Yellow
        }
      }

      return { ...region, status, color, items: regionInventory };
    });
  }, [regions, inventory]);

  return (
    <div className="relative h-[600px] w-full rounded-2xl overflow-hidden border border-gray-700 shadow-2xl z-0">
      <MapContainer 
        center={center} 
        zoom={5} 
        scrollWheelZoom={true} 
        className="h-full w-full"
        style={{ background: '#1e293b' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={isCrisisMode 
            ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" // Darker/Redder theme can be simulated with CSS filters on the container
            : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          }
        />
        
        {/* Drone Route Visualization */}
        {isCrisisMode && droneRoute && (
          <>
            <Polyline 
              positions={[droneRoute.from, droneRoute.to]} 
              pathOptions={{ color: '#ef4444', weight: 4, dashArray: '10, 10', opacity: 0.8 }} 
            />
            <Marker position={droneRoute.from}>
               <Tooltip permanent direction="top" className="bg-red-600 text-white border-0 font-bold">
                  🚁 DRONE DISPATCHED
               </Tooltip>
            </Marker>
          </>
        )}
        
        {regionData.map(region => (
          <CircleMarker
            key={region.id}
            center={[region.latitude, region.longitude]}
            pathOptions={{ 
              color: region.color,
              fillColor: region.color,
              fillOpacity: 0.6,
              weight: 2
            }}
            radius={region.status === 'no-data' ? 8 : 15}
          >
            <Popup className="glass-popup">
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-lg text-gray-800">{region.name}</h3>
                <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">{region.type}</p>
                
                {region.items.length > 0 ? (
                  <div className="space-y-1">
                    {region.items.slice(0, 3).map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.item.name}:</span>
                        <span className={item.current_stock < 50 ? "text-red-600 font-bold" : "text-green-600 font-bold"}>
                          {item.current_stock}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 italic">No items match filter.</p>
                )}
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-gray-900/90 p-4 rounded-lg border border-gray-700 backdrop-blur-sm z-[1000]">
        <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Risk Levels</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
            <span className="text-xs text-gray-300">Critical (Stockout Imminent)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="text-xs text-gray-300">Warning (Low Stock)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="text-xs text-gray-300">Healthy</span>
          </div>
          <div className="flex items-center gap-2">
             <span className="w-3 h-3 rounded-full bg-slate-500"></span>
             <span className="text-xs text-gray-300">No Data / Hidden</span>
           </div>
           {isCrisisMode && (
             <div className="flex items-center gap-2 animate-pulse mt-2 pt-2 border-t border-gray-700">
               <span className="text-lg">🚁</span>
               <span className="text-xs text-red-400 font-bold">Active Relief Route</span>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default InventoryMap;
