import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Booking = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    court: "",
    date: "",
    time: "",
    duration: "1",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Confirmed! 🎉",
      description: "We've sent a confirmation email to your address.",
    });
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      court: "",
      date: "",
      time: "",
      duration: "1",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Book Your <span className="text-primary">Court</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Reserve your preferred court time in just a few clicks. Easy, fast, and secure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Booking Steps */}
            <div className="space-y-6">
              {[
                { icon: Calendar, title: "Choose Date & Time", description: "Select your preferred slot" },
                { icon: MapPin, title: "Select Court", description: "Pick your ideal court" },
                { icon: CreditCard, title: "Complete Booking", description: "Secure your reservation" },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <step.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Booking Form */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="shadow-large">
                  <CardHeader>
                    <CardTitle>Reservation Details</CardTitle>
                    <CardDescription>Fill in your information to complete the booking</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            required
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="john@example.com"
                              value={formData.email}
                              onChange={(e) => handleChange("email", e.target.value)}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+1 (555) 123-4567"
                              value={formData.phone}
                              onChange={(e) => handleChange("phone", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Court Selection */}
                      <div>
                        <Label htmlFor="court">Court Type</Label>
                        <Select value={formData.court} onValueChange={(value) => handleChange("court", value)} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a court" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="indoor-alpha">Indoor Court Alpha - $40/hr</SelectItem>
                            <SelectItem value="indoor-beta">Indoor Court Beta - $40/hr</SelectItem>
                            <SelectItem value="outdoor-1">Outdoor Court 1 - $35/hr</SelectItem>
                            <SelectItem value="outdoor-2">Outdoor Court 2 - $35/hr</SelectItem>
                            <SelectItem value="vip-premier">VIP Court Premier - $60/hr</SelectItem>
                            <SelectItem value="vip-elite">VIP Court Elite - $60/hr</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Date and Time */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date">Date</Label>
                          <Input
                            id="date"
                            type="date"
                            value={formData.date}
                            onChange={(e) => handleChange("date", e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="time">Time</Label>
                          <Input
                            id="time"
                            type="time"
                            value={formData.time}
                            onChange={(e) => handleChange("time", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      {/* Duration */}
                      <div>
                        <Label htmlFor="duration">Duration (hours)</Label>
                        <Select value={formData.duration} onValueChange={(value) => handleChange("duration", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 hour</SelectItem>
                            <SelectItem value="1.5">1.5 hours</SelectItem>
                            <SelectItem value="2">2 hours</SelectItem>
                            <SelectItem value="3">3 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button type="submit" className="w-full gradient-accent hover-scale">
                        Confirm Booking
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Clock,
                title: "Flexible Cancellation",
                description: "Free cancellation up to 24 hours before your booking",
              },
              {
                icon: CreditCard,
                title: "Secure Payment",
                description: "Multiple payment options with secure processing",
              },
              {
                icon: Calendar,
                title: "Instant Confirmation",
                description: "Receive immediate booking confirmation via email",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <item.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
