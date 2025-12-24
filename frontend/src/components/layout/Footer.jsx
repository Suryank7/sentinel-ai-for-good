import { Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-sentinel-card border-t border-gray-800 text-gray-400 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-white text-lg font-bold mb-4">Supply Chain Sentinel</h3>
                        <p className="text-sm leading-relaxed mb-4 max-w-xs">
                            An AI-driven initiative to secure essential supply chains, prevent shortages, and ensure equitable distribution of resources during crises.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon icon={<Github size={20}/>} />
                            <SocialIcon icon={<Twitter size={20}/>} />
                            <SocialIcon icon={<Mail size={20}/>} />
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-white font-semibold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/dashboard" className="hover:text-sentinel-accent transition-colors">Live Dashboard</a></li>
                            <li><a href="/about" className="hover:text-sentinel-accent transition-colors">AI Models</a></li>
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">API Documentation</a></li>
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">System Status</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Government</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">Ministry of Supply</a></li>
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">Digital India</a></li>
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">Open Data Portal</a></li>
                            <li><a href="#" className="hover:text-sentinel-accent transition-colors">Emergency Response</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>&copy; 2025 Supply Chain Sentinel. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                        <a href="#" className="hover:text-white">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon }) => (
    <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 hover:text-white transition-all">
        {icon}
    </a>
)

export default Footer;
