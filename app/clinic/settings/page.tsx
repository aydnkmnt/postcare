"use client";

import { useState } from "react";
import {
  Building2,
  User,
  CreditCard,
  Bell,
  Shield,
  Save,
  Upload,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const [clinicName, setClinicName] = useState("Beauty Clinic NYC");
  const [email, setEmail] = useState("contact@beautyclinic.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [website, setWebsite] = useState("www.beautyclinic.com");

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Manage your clinic profile and preferences
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">
            <Building2 className="size-4 mr-2" />
            Clinic Profile
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCard className="size-4 mr-2" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="size-4 mr-2" />
            Notifications
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Clinic Information</CardTitle>
              <CardDescription>
                This information appears on your post-care pages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo Upload */}
              <div className="flex items-center gap-6">
                <Avatar className="size-20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    BC
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">
                    <Upload className="size-4 mr-2" />
                    Upload Logo
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Recommended: 200x200px, PNG or JPG
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Clinic Name</Label>
                  <Input
                    id="clinicName"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
              </div>

              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Save className="size-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Branding</CardTitle>
              <CardDescription>
                Customize how your post-care pages look
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Primary Color</Label>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-primary" />
                  <Input
                    value="#2563EB"
                    className="w-32 font-mono text-sm"
                    readOnly
                  />
                  <Badge variant="secondary">Pro Feature</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Upgrade to customize your brand colors
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Current Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/50">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">
                      Professional Plan
                    </h3>
                    <Badge>Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    150 links per purchase
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-foreground">$59</p>
                  <p className="text-sm text-muted-foreground">per package</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground">
                    Credits Remaining
                  </p>
                  <p className="text-2xl font-semibold text-foreground">
                    42 <span className="text-sm font-normal text-muted-foreground">of 150</span>
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground">Expires In</p>
                  <p className="text-2xl font-semibold text-foreground">
                    28 days
                  </p>
                </div>
              </div>

              <Button className="w-full sm:w-auto">Buy More Credits</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "Jan 3, 2026", amount: "$59", credits: "150 credits" },
                  { date: "Dec 5, 2025", amount: "$59", credits: "150 credits" },
                  { date: "Nov 8, 2025", amount: "$29", credits: "50 credits" },
                ].map((payment, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {payment.credits}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {payment.date}
                      </p>
                    </div>
                    <p className="font-medium text-foreground">
                      {payment.amount}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Email Notifications</CardTitle>
              <CardDescription>
                Choose what updates you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  label: "Link viewed",
                  description: "Get notified when a patient views their care instructions",
                  defaultChecked: true,
                },
                {
                  label: "Weekly summary",
                  description: "Receive a weekly report of your link activity",
                  defaultChecked: true,
                },
                {
                  label: "Low credits alert",
                  description: "Get notified when credits are running low",
                  defaultChecked: true,
                },
                {
                  label: "Product updates",
                  description: "Learn about new features and improvements",
                  defaultChecked: false,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Switch defaultChecked={item.defaultChecked} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
