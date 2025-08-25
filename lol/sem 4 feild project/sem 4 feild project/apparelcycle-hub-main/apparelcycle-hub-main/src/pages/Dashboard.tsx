
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Download, Users, DollarSign } from 'lucide-react';
import { fetchDonations, updateDonationStatus, generateDonationReport } from '@/services/donationService';

const Dashboard = () => {
  const { toast } = useToast();
  const [donationTab, setDonationTab] = useState("active");
  const [activeDonations, setActiveDonations] = useState([]);
  const [pastDonations, setPastDonations] = useState([]);
  const [allDonations, setAllDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminStats, setAdminStats] = useState([
    { title: "Total Donations", value: "0", icon: DollarSign, color: "bg-blue-100 text-blue-800" },
    { title: "Active Donors", value: "0", icon: Users, color: "bg-green-100 text-green-800" },
    { title: "Pending Approvals", value: "0", icon: CheckCircle, color: "bg-yellow-100 text-yellow-800" }
  ]);
  
  useEffect(() => {
    const loadDonations = async () => {
      try {
        setLoading(true);
        
        // Fetch active donations (pending + confirmed)
        const activeData = await fetchDonations('active');
        setActiveDonations(activeData);
        
        // Fetch past donations (completed)
        const pastData = await fetchDonations('completed');
        setPastDonations(pastData);
        
        // Fetch all donations
        const allData = await fetchDonations();
        setAllDonations(allData);
        
        // Update admin stats
        setAdminStats([
          { title: "Total Donations", value: allData.length.toString(), icon: DollarSign, color: "bg-blue-100 text-blue-800" },
          { title: "Active Donors", value: [...new Set(allData.map(d => d.donor))].length.toString(), icon: Users, color: "bg-green-100 text-green-800" },
          { title: "Pending Approvals", value: allData.filter(d => d.status === 'pending').length.toString(), icon: CheckCircle, color: "bg-yellow-100 text-yellow-800" }
        ]);
      } catch (error) {
        console.error("Error loading donations:", error);
        toast({
          title: "Error",
          description: "Failed to load donations. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };
    
    loadDonations();
  }, [toast]);

  const handleApprove = async (id) => {
    try {
      await updateDonationStatus(id, 'confirmed');
      toast({
        title: "Donation Approved",
        description: `Donation #${id} has been approved successfully.`,
      });
      
      // Refresh donations after approval
      const activeData = await fetchDonations('active');
      setActiveDonations(activeData);
      const allData = await fetchDonations();
      setAllDonations(allData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve donation. Please try again.",
      });
    }
  };

  const handleReject = async (id) => {
    try {
      await updateDonationStatus(id, 'rejected');
      toast({
        title: "Donation Rejected",
        description: `Donation #${id} has been rejected.`,
      });
      
      // Refresh donations after rejection
      const activeData = await fetchDonations('active');
      setActiveDonations(activeData);
      const allData = await fetchDonations();
      setAllDonations(allData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject donation. Please try again.",
      });
    }
  };

  const handleDownloadReport = async () => {
    try {
      const blob = await generateDonationReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `donation-report-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Report Generated",
        description: "Donation report has been downloaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate report. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="bg-gray-50 flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <Badge className="bg-brand-blue hover:bg-blue-700 text-white text-sm py-1 px-3">
              ADMIN CONTROL PANEL
            </Badge>
          </div>
          
          {/* Admin Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {adminStats.map((stat, index) => (
              <Card key={index} className="border-l-4 border-brand-orange">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-full mr-4 ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <p className="text-lg">Loading donation data...</p>
            </div>
          ) : (
            <Tabs defaultValue="active" value={donationTab} onValueChange={setDonationTab} className="mb-8">
              <TabsList>
                <TabsTrigger value="active">Active Donations</TabsTrigger>
                <TabsTrigger value="past">Past Donations</TabsTrigger>
                <TabsTrigger value="all">All Donations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6">
                <Card>
                  <CardHeader className="bg-gray-100 py-4">
                    <CardTitle className="text-lg">Active Donations Management</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Donor</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {activeDonations.length > 0 ? (
                          activeDonations.map((donation) => (
                            <TableRow key={donation._id}>
                              <TableCell className="font-medium">{donation._id.substring(0, 6)}</TableCell>
                              <TableCell>{donation.donor}</TableCell>
                              <TableCell>{donation.contact}</TableCell>
                              <TableCell>{donation.date}<br />{donation.time}</TableCell>
                              <TableCell>{donation.items}</TableCell>
                              <TableCell className="max-w-xs truncate">{donation.location}</TableCell>
                              <TableCell>
                                <Badge className={
                                  donation.status === "confirmed" 
                                    ? "bg-green-100 text-green-800 hover:bg-green-100" 
                                    : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                }>
                                  {donation.status.toUpperCase()}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="border-green-500 text-green-600 hover:bg-green-50"
                                    onClick={() => handleApprove(donation._id)}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Approve
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="border-red-500 text-red-600 hover:bg-red-50"
                                    onClick={() => handleReject(donation._id)}
                                  >
                                    <XCircle className="h-4 w-4 mr-1" />
                                    Reject
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center py-4">No active donations found</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="past" className="mt-6">
                <Card>
                  <CardHeader className="bg-gray-100 py-4">
                    <CardTitle className="text-lg">Past Donations History</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Donor</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pastDonations.length > 0 ? (
                          pastDonations.map((donation) => (
                            <TableRow key={donation._id}>
                              <TableCell className="font-medium">{donation._id.substring(0, 6)}</TableCell>
                              <TableCell>{donation.donor}</TableCell>
                              <TableCell>{donation.contact}</TableCell>
                              <TableCell>{donation.date}<br />{donation.time}</TableCell>
                              <TableCell>{donation.items}</TableCell>
                              <TableCell>{donation.location}</TableCell>
                              <TableCell>
                                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                                  COMPLETED
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="border-brand-blue text-brand-blue hover:bg-blue-50"
                                >
                                  <Download className="h-4 w-4 mr-1" />
                                  Report
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center py-4">No past donations found</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="all" className="mt-6">
                <Card>
                  <CardHeader className="bg-gray-100 py-4">
                    <CardTitle className="text-lg">All Donations Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Donor</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allDonations.length > 0 ? (
                          allDonations.map((donation) => (
                            <TableRow key={donation._id}>
                              <TableCell className="font-medium">{donation._id.substring(0, 6)}</TableCell>
                              <TableCell>{donation.donor}</TableCell>
                              <TableCell>{donation.date}</TableCell>
                              <TableCell>{donation.items}</TableCell>
                              <TableCell>
                                <Badge className={
                                  donation.status === "completed" 
                                    ? "bg-green-100 text-green-800 hover:bg-green-100" 
                                    : donation.status === "confirmed"
                                      ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                      : donation.status === "rejected"
                                        ? "bg-red-100 text-red-800 hover:bg-red-100"
                                        : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                }>
                                  {donation.status.toUpperCase()}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Button 
                                  size="sm" 
                                  className="bg-brand-blue hover:bg-blue-700"
                                >
                                  View Details
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center py-4">No donations found</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
          
          <div className="text-center my-8">
            <Button 
              className="bg-brand-orange hover:bg-orange-600 text-lg py-6 px-8"
              onClick={handleDownloadReport}
            >
              Generate Donation Report
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
