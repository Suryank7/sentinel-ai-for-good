import { Link } from 'react-router-dom';
import { Package, BarChart2, Info, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-sentinel-dark/95 backdrop-blur-md border-b border-gray-700 sticky top-0 z-[1000]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                                <Package className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
                                Sentinel
                            </span>
                        </Link>
                    </div>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <NavLink to="/" icon={<Package size={16}/>}>Home</NavLink>
                            <NavLink to="/dashboard" icon={<BarChart2 size={16}/>}>Live Monitor</NavLink>
                            <NavLink to="/about" icon={<Info size={16}/>}>Methodology</NavLink>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-400 hover:text-white p-2"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-sentinel-card border-b border-gray-700">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
                        <MobileNavLink to="/dashboard" onClick={() => setIsOpen(false)}>Live Monitor</MobileNavLink>
                        <MobileNavLink to="/about" onClick={() => setIsOpen(false)}>Methodology</MobileNavLink>
                    </div>
                </div>
            )}
        </nav>
    );
};

const NavLink = ({ to, children, icon }) => (
    <Link to={to} className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 transition-all">
        {icon}
        {children}
    </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
    <Link 
        to={to} 
        onClick={onClick}
        className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700"
    >
        {children}
    </Link>
);

export default Navbar;
