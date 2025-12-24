import { Link } from 'react-router-dom';
import { Shield, Activity, Truck, Map as MapIcon, ChevronRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="bg-sentinel-dark min-h-screen text-white font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-green-900/20 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-green-400 to-teal-400">
              Securing the Nation's Supply Chain
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              An AI-powered intelligence network designed to predict shortages, optimize distribution, and ensure ensuring essential goods reach every citizen, every time.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/dashboard" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2">
                Launch Command Center <ChevronRight size={20} />
              </Link>
              <Link to="/about" className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-lg font-bold text-lg hover:bg-gray-700 transition-all">
                Learn Methodology
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Activity className="text-red-400" size={32} />}
            title="Real-Time Monitoring"
            desc="Live tracking of inventory across thousands of warehouse and retail nodes using IoT-ready data ingestion."
          />
          <FeatureCard 
            icon={<Shield className="text-blue-400" size={32} />}
            title="AI Stock Prediction"
            desc="Advanced forecasting models that predict stock-outs days in advance, allowing for proactive redistribution."
          />
          <FeatureCard 
            icon={<MapIcon className="text-green-400" size={32} />}
            title="Geo-Spatial Intelligence"
            desc="Interactive heatmaps offering specific insights into regional disparaties and critical supply gaps."
          />
        </div>
      </div>

      {/* Impact Section */}
      <div className="bg-sentinel-card border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6 text-white">Why Sentinel?</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <Truck className="text-sentinel-accent mt-1" />
                <span><strong>Crisis Response:</strong> "War Room" mode for immediate disaster relief coordination.</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-sentinel-accent mt-1" />
                <span><strong>Last-Mile Connectivity:</strong> SOS integration ensures no rural area is left behind.</span>
              </li>
              <li className="flex items-start gap-3">
                <Activity className="text-sentinel-accent mt-1" />
                <span><strong>Accessible for All:</strong> Voice-enabled interface for hands-free operation in the field.</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 bg-gray-900 rounded-2xl p-8 border border-gray-700 shadow-2xl">
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-blue-400">22+</div>
                    <div className="text-sm text-gray-500">States Monitored</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-400">98%</div>
                    <div className="text-sm text-gray-500">Prediction Accuracy</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-red-500">&lt; 2h</div>
                    <div className="text-sm text-gray-500">Response Time</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-yellow-400">24/7</div>
                    <div className="text-sm text-gray-500">Automated Watch</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-sentinel-card p-8 rounded-2xl border border-gray-800 hover:border-sentinel-accent transition-all hover:shadow-lg group">
    <div className="bg-gray-800 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 leading-relaxed">
      {desc}
    </p>
  </div>
)

export default Landing;
