import { Share2, Server, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-sentinel-dark text-white font-sans py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold mb-8 border-b border-gray-700 pb-4">Methodology & Architecture</h1>
                
                <div className="space-y-12">
                    <Section 
                        title="1. Data Ingestion Layer"
                        icon={<Server className="text-blue-400" />}
                        text="Sentinel aggregates data from diverse sources including Warehouse Management Systems (WMS), Point of Sale (POS) terminals, and field reports. This data is normalized and stored in a high-performance scalable database."
                    />
                    
                    <Section 
                        title="2. Predictive Analytics Engine"
                        icon={<Share2 className="text-green-400" />}
                        text="Using advanced time-series analysis (ARIMA/Prophet-based logic), the system forecasts daily consumption rates. It identifies anomalies—such as panic buying spikes—and adjusts the 'Days Inventory Outstanding' (DIO) metrics in real-time."
                    />
                    
                    <Section 
                        title="3. Geo-Spatial Visualization"
                        icon={<Globe className="text-purple-400" />}
                        text="The frontend utilizes Leaflet.js to render a tactical view of the supply chain. Nodes are color-coded by risk level (Green/Yellow/Red). The 'Crisis Mode' simulation demonstrates the system's ability to plan emergency logistics via drone corridors."
                    />
                    
                    <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 mt-12">
                        <h3 className="text-xl font-bold mb-4">Tech Stack</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-300">
                            <div>• React + Vite</div>
                            <div>• Tailwind CSS</div>
                            <div>• FastAPI (Python)</div>
                            <div>• SQLAlchemy</div>
                            <div>• Scikit-Learn</div>
                            <div>• Leaflet Maps</div>
                            <div>• Recharts</div>
                            <div>• Web Speech API</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Section = ({ title, icon, text }) => (
    <div className="flex gap-6">
        <div className="bg-gray-800 h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0">
            {icon}
        </div>
        <div>
            <h2 className="text-2xl font-bold mb-3 text-white">{title}</h2>
            <p className="text-gray-400 leading-relaxed text-lg">{text}</p>
        </div>
    </div>
)

export default About;
