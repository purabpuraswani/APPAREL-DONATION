
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Camera, PlusCircle, Search, Shirt, ShoppingBag, BookOpen } from 'lucide-react';

const Donate = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState("");
  const [donationItems, setDonationItems] = useState({
    clothes: 0,
    footwear: 0,
    stationary: 0
  });
  const [donationMode, setDonationMode] = useState("");
  
  const handleAddItem = (item: keyof typeof donationItems) => {
    setDonationItems({
      ...donationItems,
      [item]: donationItems[item] + 1
    });
    
    toast({
      title: "Item Added",
      description: `Added 1 ${item} to your donation.`,
    });
  };
  
  const handleSubmit = () => {
    if (step === 3 && donationMode) {
      toast({
        title: "Donation Scheduled",
        description: "Your donation has been successfully scheduled.",
      });
      navigate("/dashboard");
    } else {
      setStep(step + 1);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="bg-gray-50 flex-grow py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-center">Donate Items</h1>
          
          <div className="max-w-4xl mx-auto">
            {/* Step Indicator */}
            <div className="flex justify-between mb-8">
              <div className={`flex flex-col items-center ${step >= 1 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  step >= 1 ? 'bg-brand-blue text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  1
                </div>
                <span className="text-sm font-medium">Location</span>
              </div>
              
              <div className={`flex flex-col items-center ${step >= 2 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  step >= 2 ? 'bg-brand-blue text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  2
                </div>
                <span className="text-sm font-medium">Choose Items</span>
              </div>
              
              <div className={`flex flex-col items-center ${step >= 3 ? 'text-brand-blue' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  step >= 3 ? 'bg-brand-blue text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  3
                </div>
                <span className="text-sm font-medium">Choose Mode</span>
              </div>
            </div>
            
            {/* Step Content */}
            <Card className="mb-8">
              <CardContent className="p-6">
                {step === 1 && (
                  <div>
                    <h2 className="text-xl font-bold mb-6 text-center">HELP US WITH YOUR EXACT LOCATION</h2>
                    <div className="flex space-x-3 mb-4">
                      <Input 
                        placeholder="Building, Area/Block" 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="flex-grow"
                      />
                      <Button className="bg-brand-orange hover:bg-orange-600">
                        <Search size={20} />
                      </Button>
                    </div>
                  </div>
                )}
                
                {step === 2 && (
                  <div>
                    <h2 className="text-xl font-bold mb-6 text-center">CHOOSE ITEMS</h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center bg-gray-100 rounded-lg p-3">
                        <div className="w-10 h-10 mr-3 flex-shrink-0">
                          <Shirt size={40} className="text-gray-700" />
                        </div>
                        <span className="flex-grow font-medium">Clothes</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-semibold">{donationItems.clothes}</span>
                          <Button 
                            className="bg-brand-orange hover:bg-orange-600"
                            onClick={() => handleAddItem('clothes')}
                          >
                            Add <PlusCircle size={16} className="ml-1" />
                          </Button>
                          <Button variant="ghost" className="p-2">
                            <Camera size={20} />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center bg-gray-100 rounded-lg p-3">
                        <div className="w-10 h-10 mr-3 flex-shrink-0">
                          <ShoppingBag size={40} className="text-gray-700" />
                        </div>
                        <span className="flex-grow font-medium">Footwears</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-semibold">{donationItems.footwear}</span>
                          <Button 
                            className="bg-brand-orange hover:bg-orange-600"
                            onClick={() => handleAddItem('footwear')}
                          >
                            Add <PlusCircle size={16} className="ml-1" />
                          </Button>
                          <Button variant="ghost" className="p-2">
                            <Camera size={20} />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center bg-gray-100 rounded-lg p-3">
                        <div className="w-10 h-10 mr-3 flex-shrink-0">
                          <BookOpen size={40} className="text-gray-700" />
                        </div>
                        <span className="flex-grow font-medium">Stationary</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-semibold">{donationItems.stationary}</span>
                          <Button 
                            className="bg-brand-orange hover:bg-orange-600"
                            onClick={() => handleAddItem('stationary')}
                          >
                            Add <PlusCircle size={16} className="ml-1" />
                          </Button>
                          <Button variant="ghost" className="p-2">
                            <Camera size={20} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {step === 3 && (
                  <div>
                    <h2 className="text-xl font-bold mb-6 text-center">CHOOSE MODE</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button 
                        variant="outline" 
                        className={`h-auto py-8 text-lg ${
                          donationMode === 'pickup' 
                            ? 'border-2 border-brand-orange bg-brand-orange/5' 
                            : 'border-gray-200'
                        }`}
                        onClick={() => setDonationMode('pickup')}
                      >
                        1) Schedule a Pickup
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        className={`h-auto py-8 text-lg ${
                          donationMode === 'dropoff' 
                            ? 'border-2 border-brand-orange bg-brand-orange/5' 
                            : 'border-gray-200'
                        }`}
                        onClick={() => setDonationMode('dropoff')}
                      >
                        2) Donate at droppoint
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <div className="flex justify-center">
              <Button 
                className="bg-gray-700 hover:bg-gray-800 px-10 py-6 text-lg"
                onClick={handleSubmit}
                disabled={
                  (step === 1 && !location) || 
                  (step === 2 && Object.values(donationItems).every(v => v === 0)) ||
                  (step === 3 && !donationMode)
                }
              >
                {step === 3 ? 'PROCEED' : 'NEXT'}
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Donate;
