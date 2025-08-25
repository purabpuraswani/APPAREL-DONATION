import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Phone, Mail, User } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="w-full">
      {/* Top contact bar */}
      <div className="bg-brand-blue text-white py-2 px-6 flex justify-between items-center text-sm">
        <div className="flex items-center space-x-6">
          <span className="flex items-center">
            <Phone size={16} className="mr-2" />
            +91 7021156564
          </span>
          <span className="hidden md:flex items-center">
            <Mail size={16} className="mr-2" />
            info@apparelcyclehub.com
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="flex items-center hover:text-brand-orange transition-colors text-sm">
            <User size={16} className="mr-2" />
            Login/Register
          </Link>
        </div>
      </div>
      
      {/* Main navbar */}
      <div className="bg-white shadow-md py-6 px-8">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="/lovable-uploads/7eb1f598-f284-4619-a7d1-f85d84451975.png" alt="Apna Shelter" className="h-14" />
            <span className="ml-3 text-2xl font-bold text-brand-blue">Apna Shelter</span>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-brand-orange transition-colors font-medium text-lg">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-brand-orange transition-colors font-medium text-lg">
              About Us
            </Link>
            <Link to="/campaign" className="text-gray-700 hover:text-brand-orange transition-colors font-medium text-lg">
              Campaign
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-brand-orange transition-colors font-medium text-lg">
              Dashboard
            </Link>
          </nav>
          
          <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white text-lg px-8 py-6">
            Donate Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
