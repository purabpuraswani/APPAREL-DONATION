
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("otp");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "OTP has been sent to your email/mobile.",
    });
  };
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Login successful!",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center py-12 bg-gray-50">
        <div className="w-full max-w-md px-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">SIGN INTO YOUR ACCOUNT</CardTitle>
              {activeTab === "register" && (
                <CardDescription>One Time Registration</CardDescription>
              )}
            </CardHeader>
            
            <CardContent>
              <Tabs 
                defaultValue="otp" 
                value={activeTab} 
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-2 mb-8">
                  <TabsTrigger value="otp" className="rounded-md">SMS-OTP</TabsTrigger>
                  <TabsTrigger value="password" className="rounded-md">PASSWORD</TabsTrigger>
                </TabsList>
                
                <TabsContent value="otp">
                  {activeTab === "otp" && !fullName && (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-4">
                        <Input
                          placeholder="Email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="border-brand-orange/50 focus:border-brand-orange"
                        />
                        
                        <Button 
                          type="submit" 
                          className="w-full bg-brand-orange hover:bg-orange-600"
                        >
                          GET OTP
                        </Button>
                      </div>
                      
                      <div className="text-center pt-4">
                        <p className="text-sm text-gray-500 mb-2">FIRST TIME USER?</p>
                        <Button 
                          variant="outline" 
                          className="border-gray-500 hover:bg-gray-100"
                          onClick={() => setActiveTab("register")}
                        >
                          Click Here
                        </Button>
                      </div>
                    </form>
                  )}
                </TabsContent>
                
                <TabsContent value="password">
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                      <Input
                        placeholder="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border-brand-orange/50 focus:border-brand-orange"
                      />
                      
                      <Input
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border-brand-orange/50 focus:border-brand-orange"
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-brand-orange hover:bg-orange-600"
                      >
                        Login
                      </Button>
                    </div>
                    
                    <div className="text-center pt-4">
                      <p className="text-sm text-gray-500 mb-2">Don't have an account?</p>
                      <Button 
                        variant="outline" 
                        className="border-gray-500 hover:bg-gray-100"
                        onClick={() => setActiveTab("register")}
                      >
                        Register
                      </Button>
                    </div>
                  </form>
                </TabsContent>
                
                <TabsContent value="register">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      placeholder="Email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="border-brand-orange/50 focus:border-brand-orange"
                    />
                    
                    <Input
                      placeholder="Full Name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="border-brand-orange/50 focus:border-brand-orange"
                    />
                    
                    <Input
                      placeholder="Mobile No"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                      className="border-brand-orange/50 focus:border-brand-orange"
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-brand-orange hover:bg-orange-600"
                    >
                      GET OTP
                    </Button>
                    
                    <div className="text-center pt-4">
                      <p className="text-sm text-gray-500 mb-2">ALREADY HAVE AN ACCOUNT?</p>
                      <Button 
                        variant="outline" 
                        className="border-gray-500 hover:bg-gray-100"
                        onClick={() => setActiveTab("otp")}
                      >
                        Click Here
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Login;
