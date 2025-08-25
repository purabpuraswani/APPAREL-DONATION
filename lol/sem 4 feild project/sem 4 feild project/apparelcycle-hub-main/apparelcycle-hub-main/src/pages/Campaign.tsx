import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, MapPin, Users } from 'lucide-react';

const Campaign = () => {
  const campaigns = [
    {
      id: 1,
      title: "Winter Clothing Drive",
      image: "/lovable-uploads/e64b5dde-f93d-4242-9c7c-4809d4068e69.png",
      location: "Naibed East, Mumbai",
      date: "December 25, 2023",
      participants: 45,
      description: "Our winter clothing drive provided warm garments to over 200 families living in underserved communities in eastern Mumbai.",
      status: "completed"
    },
    {
      id: 2,
      title: "Back to School Donation",
      image: "/lovable-uploads/b17d345d-2534-4a64-a345-1677dea6e56f.png",
      location: "Andheri West, Mumbai",
      date: "June 15, 2024",
      participants: 30,
      description: "Help children start the school year right with donations of uniforms, shoes and stationery items for underprivileged students.",
      status: "upcoming"
    },
    {
      id: 3,
      title: "Monsoon Relief Campaign",
      image: "/lovable-uploads/b83be348-a058-423b-829d-0eaf25f1521c.png",
      location: "Various locations across Mumbai",
      date: "July 20, 2024",
      participants: 60,
      description: "Join us in providing waterproof clothing and essential items to communities vulnerable during the monsoon season.",
      status: "upcoming"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-5xl font-bold mb-8">Our Campaigns</h1>
            <p className="text-2xl text-gray-600">
              We organize regular donation drives and community outreach programs to 
              maximize our impact and reach those who need help the most.
            </p>
          </div>
          
          {/* Featured Campaign */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-20">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src="/lovable-uploads/e64b5dde-f93d-4242-9c7c-4809d4068e69.png" 
                  alt="Featured Campaign" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-12">
                <div className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-800 font-medium text-lg mb-6">
                  Successful Campaign
                </div>
                <h2 className="text-4xl font-bold mb-6">Winter Relief Initiative</h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  In an effort to uplift underprivileged communities, 
                  GiveCycle successfully executed its winter 
                  campaign at Naibed East Mumbai on 
                  December 25, 2023. This initiative was aimed at 
                  providing underprivileged communities with full 
                  access to quality apparel.
                </p>
                
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center text-gray-700 text-lg">
                    <MapPin size={24} className="mr-3 text-brand-orange" />
                    Naibed East, Mumbai
                  </div>
                  <div className="flex items-center text-gray-700 text-lg">
                    <Calendar size={24} className="mr-3 text-brand-orange" />
                    December 25, 2023
                  </div>
                  <div className="flex items-center text-gray-700 text-lg">
                    <Users size={24} className="mr-3 text-brand-orange" />
                    45 Volunteers
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-lg text-gray-500 mb-1">Donated By:</span>
                    <span className="font-semibold text-xl text-yellow-500">Cotton King</span>
                  </div>
                  <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-6 text-lg">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Campaign Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={campaign.image} 
                  alt={campaign.title} 
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-8">
                  <div className={`inline-block px-4 py-2 rounded-full text-lg font-medium mb-4 ${
                    campaign.status === 'completed' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {campaign.status === 'completed' ? 'Completed' : 'Upcoming'}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{campaign.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{campaign.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-gray-700 text-lg">
                      <MapPin size={20} className="mr-3 text-brand-orange" />
                      {campaign.location}
                    </div>
                    <div className="flex items-center text-gray-700 text-lg">
                      <Calendar size={20} className="mr-3 text-brand-orange" />
                      {campaign.date}
                    </div>
                    <div className="flex items-center text-gray-700 text-lg">
                      <Users size={20} className="mr-3 text-brand-orange" />
                      {campaign.participants} Volunteers
                    </div>
                  </div>
                  
                  <Button className="w-full bg-brand-orange hover:bg-orange-600 text-white py-6 text-lg">
                    {campaign.status === 'completed' ? 'View Details' : 'Join Campaign'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Campaign;
