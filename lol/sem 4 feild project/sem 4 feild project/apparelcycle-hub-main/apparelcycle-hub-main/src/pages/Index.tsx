import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shirt, ShoppingBag, BookOpen, Users } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <div 
        className="relative h-[600px] bg-cover bg-center" 
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/lovable-uploads/collage.png.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-6">
            Donations Even If It Is A <br />Small Can Bring <span className="text-brand-orange">Bigger</span> Impact
          </h1>
          <p className="text-2xl text-center mb-10 max-w-3xl">
            Your contribution is changing lives one donation at a time
          </p>
          <Link to="/signin">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-xl px-10 py-7">
              DONATE NOW
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Donation Categories */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">DONATE ALMOST ANYTHING</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-brand-orange flex items-center justify-center mb-6">
                <Shirt className="text-white" size={56} />
              </div>
              <h3 className="text-2xl font-semibold">Clothes</h3>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-brand-orange flex items-center justify-center mb-6">
                <ShoppingBag className="text-white" size={56} />
              </div>
              <h3 className="text-2xl font-semibold">Accessories</h3>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-brand-orange flex items-center justify-center mb-6">
                <BookOpen className="text-white" size={56} />
              </div>
              <h3 className="text-2xl font-semibold">Stationary</h3>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-brand-orange flex items-center justify-center mb-6">
                <Users className="text-white" size={56} />
              </div>
              <h3 className="text-2xl font-semibold">Volunteer</h3>
            </div>
          </div>
        </div>
      </div>
      
      {/* Impact Section */}
      <div className="py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Our Impact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Card className="text-center p-12 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-brand-orange mb-4">5,000+</div>
                <div className="text-xl">Lives Impacted Through Our Campaign</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-12 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-brand-orange mb-4">20,000+</div>
                <div className="text-xl">Clothes Donated Across Communities Where Needed</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-12 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-brand-orange mb-4">100+</div>
                <div className="text-xl">Active Volunteers Helping to Reach Many Lives</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Volunteer CTA */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Wish To Participate In Our Campaigns?</h2>
              <Link to="/volunteer">
                <Button className="bg-brand-orange hover:bg-orange-600 text-xl px-10 py-7">
                  Become A Volunteer
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <img src={`${process.env.PUBLIC_URL}/images/login.png`} alt="Login Page" className="rounded-lg shadow-md" />
              <img src={`${process.env.PUBLIC_URL}/images/donate.png`} alt="Donate Page" className="rounded-lg shadow-md" />
              <img src={`${process.env.PUBLIC_URL}/images/signup.png`} alt="Signup Page" className="rounded-lg shadow-md" />
              <img src={`${process.env.PUBLIC_URL}/images/register.png`} alt="Register Page" className="rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Campaign */}
      <div className="py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Our Recent Campaign</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-1">
              <img src={`${process.env.PUBLIC_URL}/lovable-uploads/e64b5dde-f93d-4242-9c7c-4809d4068e69.png`} alt="Recent Campaign" className="rounded-lg shadow-md w-full" />
            </div>
            
            <div className="md:col-span-2">
              <p className="mb-8">
                In an effort to uplift underprivileged communities, 
                Apna Shelter successfully executed its winter 
                campaign at <strong>Naibed East Mumbai</strong> on 
                <strong>December 25, 2023</strong>. This initiative was aimed at 
                providing underprivileged communities with full 
                access to quality apparel.
              </p>
              <p className="mb-8">
                The event was much than just a donation—it was 
                a gesture of care and solidarity. The recipients 
                of these donations expressed their gratitude, 
                and the warmth of their smiles reflected the live impact 
                of this noble effort.
              </p>
              
              <div className="flex items-center mt-8">
                <span className="mr-2 font-medium">Donated By:</span>
                <span className="text-yellow-500 font-bold">Cotton King</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default HomePage;
