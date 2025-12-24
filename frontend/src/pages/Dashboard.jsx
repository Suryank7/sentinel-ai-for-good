import { useState, useEffect } from 'react'
import { api } from '../services/api'
import InventoryMap from '../components/map/InventoryMap'
import DashboardCharts from '../components/dashboard/DashboardCharts'
import { Filter, RefreshCw, Mic, MicOff, AlertTriangle } from 'lucide-react'
import useVoiceCommands from '../hooks/useVoiceCommands'
import SOSModal from '../components/dashboard/SOSModal'

function Dashboard() {
  const [regions, setRegions] = useState([])
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)
  
  const [regionFilter, setRegionFilter] = useState('') // All, Warehouse, Retail
  const [riskFilter, setRiskFilter] = useState(false) // Show Critical only
  
  // Crisis Mode State
  const [crisisMode, setCrisisMode] = useState(false);
  const [droneRoute, setDroneRoute] = useState(null);
  const [isSOSOpen, setIsSOSOpen] = useState(false);

  const handleSimulateCrisis = async () => {
    try {
        setLoading(true);
        const result = await api.simulateCrisis();
        
        // Enable Crisis Mode
        setCrisisMode(true);
        setRegionFilter(''); // Reset filters to show full impact
        setRiskFilter(true); // Auto-focus on risks
        
        if (result.relief_coords && result.disaster_coords) {
            setDroneRoute({
                from: result.relief_coords,
                to: result.disaster_coords,
                fromName: result.relief_hub,
                toName: result.disaster_zone
            });
        }
        
        // Re-fetch data to show the stock crash
        await fetchData(); 
    } catch (e) {
        console.error("Crisis Simulation Failed", e);
    } finally {
        setLoading(false);
    }
  };

  // Voice Commands
  const { isListening, toggleListening, transcript } = useVoiceCommands({
    filterWarehouse: () => setRegionFilter('Warehouse'),
    filterRetail: () => setRegionFilter('Retail'),
    resetFilters: () => setRegionFilter(''),
    toggleRisk: () => setRiskFilter(prev => !prev),
    triggerCrisis: handleSimulateCrisis
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      // Build filter object
      const filters = {};
      if (regionFilter) filters.region_type = regionFilter;
      if (riskFilter) filters.min_stock = 50; // Simple threshold for Critical
      
      // Auto-refresh SOS alerts
      api.getInventory(filters).then(res => {
         // Check if any SOS alerts exist? For now just fetch
         return res;
      });

      const [regionsRes, inventoryRes] = await Promise.all([
        api.getRegions(),
        api.getInventory(filters)
      ]);
      setRegions(regionsRes);
      setInventory(inventoryRes);
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [regionFilter, riskFilter]);

  return (
    <div className="min-h-screen bg-sentinel-dark text-white p-6 font-sans">
      <header className="mb-8 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
            Live Monitor
          </h1>
          <p className="text-gray-400 mt-1 text-sm">Real-time Supply Chain Nodes & Inventory Levels</p>
        </div>
        
        {/* Controls */}
        <div className="flex flex-wrap gap-3 bg-sentinel-card p-2 rounded-xl border border-gray-700">
           <div className="flex items-center gap-2 px-2">
             <Filter size={16} className="text-gray-400" />
             <select 
               className="bg-gray-800 text-white text-sm border border-gray-600 rounded-md px-2 py-1 focus:outline-none focus:border-sentinel-accent"
               value={regionFilter}
               onChange={(e) => setRegionFilter(e.target.value)}
             >
               <option value="">All Regions</option>
               <option value="Warehouse">Warehouses</option>
               <option value="Retail">Retail Centers</option>
               <option value="Hospital">Hospitals</option>
             </select>
           </div>
           
           <button 
             onClick={toggleListening}
             className={`p-2 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
             title={isListening ? "Listening... Say 'Warehouse', 'Critical', or 'Crisis'" : "Enable Voice Control"}
           >
             {isListening ? <Mic size={18} /> : <MicOff size={18} />}
           </button>

           <button 
             className={`px-3 py-1 rounded-md text-sm border transition-all ${riskFilter ? 'bg-red-900/50 border-red-500 text-red-200' : 'bg-gray-800 border-gray-600 text-gray-300'}`}
             onClick={() => setRiskFilter(!riskFilter)}
           >
             {riskFilter ? 'Show All' : 'Critical Only'}
           </button>

           <button 
             onClick={fetchData}
             className="p-2 hover:bg-gray-700 rounded-full transition-colors"
             title="Refresh Data"
           >
             <RefreshCw size={18} className={loading ? "animate-spin text-sentinel-accent" : "text-gray-400"} />
           </button>
           
           <button
             onClick={handleSimulateCrisis}
             className={`ml-2 px-4 py-1 rounded-md font-bold text-sm transition-all animate-pulse ${crisisMode ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.7)]' : 'bg-red-900/40 text-red-200 border border-red-800 hover:bg-red-800'}`}
           >
             {crisisMode ? '⚠ CRISIS ACTIVE' : '⚠ SIMULATE CRISIS'}
           </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Row: Stats & Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Stats Column */}
           <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <StatusCard 
                  title="Monitored Nodes" 
                  value={loading ? '-' : regions.length} 
                  color="text-blue-400" 
                />
                <StatusCard 
                  title="Critical Risks" 
                  value={loading ? '-' : inventory.filter(i => i.current_stock < 50).length} 
                  color="text-red-500" 
                />
              </div>
              
              <div className="bg-sentinel-card p-6 rounded-2xl border border-gray-700 h-[300px] overflow-y-auto custom-scrollbar">
                <h2 className="text-xl font-semibold mb-4 text-gray-200 sticky top-0 bg-sentinel-card pb-2 border-b border-gray-700">Live Risk Feed</h2>
                 <div className="space-y-3">
                   {inventory.filter(i => i.current_stock < 50).map(inv => (
                     <AlertItem key={inv.id} inv={inv} />
                   ))}
                   {!loading && inventory.filter(i => i.current_stock < 50).length === 0 && (
                     <p className="text-gray-500 text-sm italic text-center mt-10">No critical risks detected.</p>
                   )}
                 </div>
              </div>
           </div>

           {/* Charts Column */}
           <div className="lg:col-span-2">
             <DashboardCharts inventory={inventory} />
           </div>
        </div>

        {/* Bottom Row: Map */}
        <div className="relative">
           <h2 className="text-xl font-bold mb-4 text-gray-200 flex items-center gap-2">
             <span className="w-2 h-6 bg-sentinel-accent rounded-full display-block"></span>
             Network Heatmap
           </h2>
           {loading ? (
             <div className="h-[600px] w-full bg-sentinel-card rounded-2xl animate-pulse flex items-center justify-center border border-gray-800">
               <span className="text-gray-500 font-mono tracking-widest text-lg">INITIALIZING SATELLITE FEED...</span>
             </div>
           ) : (
             <InventoryMap regions={regions} inventory={inventory} droneRoute={droneRoute} isCrisisMode={crisisMode} />
           )}
        </div>

        {/* SOS Floating Button */}
        <button
          onClick={() => setIsSOSOpen(true)}
          className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.6)] z-[50] animate-bounce-slow transition-transform hover:scale-110"
          title="REPORT EMERGENCY"
        >
          <AlertTriangle size={32} />
        </button>

        <SOSModal 
          isOpen={isSOSOpen} 
          onClose={() => setIsSOSOpen(false)} 
          regions={regions} 
          onSuccess={fetchData}
        />
      </main>
    </div>
  )
}

function StatusCard({ title, value, color }) {
  return (
    <div className="bg-sentinel-card p-6 rounded-xl border border-gray-700 hover:border-sentinel-accent transition-all duration-300 group hover:shadow-lg hover:shadow-sentinel-accent/10">
      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider group-hover:text-gray-300 transition-colors">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${color} transition-transform group-hover:scale-110 origin-left`}>{value}</p>
    </div>
  )
}

function AlertItem({ inv }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-800/40 hover:bg-gray-800 rounded-lg border-l-4 border-red-500 transition-colors cursor-default">
      <div>
        <h4 className="font-medium text-sm text-gray-200">{inv.item.name}</h4>
        <div className="flex items-center gap-2">
           <span className="text-xs text-gray-500 bg-gray-900 px-1.5 py-0.5 rounded uppercase tracking-wider">{inv.region.name}</span>
        </div>
      </div>
      <div className="text-right">
        <span className="text-red-400 font-bold text-lg block leading-none">{inv.current_stock}</span>
        <span className="text-[10px] text-gray-600 uppercase">Units Left</span>
      </div>
    </div>
  )
}

export default Dashboard;
