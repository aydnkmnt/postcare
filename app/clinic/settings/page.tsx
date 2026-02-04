"use client";

import { useState, useEffect, useRef } from "react";
import {
  Building2,
  CreditCard,
  Bell,
  Shield,
  Save,
  Upload,
  Loader2,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { format } from "date-fns";
import { createClient } from "@/lib/supabase/client";
import { BuyCreditsModal } from "@/components/buy-credits-modal";

interface Clinic {
  id: string;
  clinic_name: string;
  email: string;
  phone: string | null;
  website: string | null;
  logo_url: string | null;
  plan: string;
  status: string;
  credits: number;
  primary_color: string | null;
  notify_link_viewed: boolean;
  notify_weekly_summary: boolean;
  notify_low_credits: boolean;
  notify_product_updates: boolean;
  created_at: string;
  last_purchase_plan: string | null;
}

interface Transaction {
  id: string;
  amount: number;
  credits_purchased: number;
  status: string;
  created_at: string;
}

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [clinicName, setClinicName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  // Notification state
  const [notifyLinkViewed, setNotifyLinkViewed] = useState(true);
  const [notifyWeeklySummary, setNotifyWeeklySummary] = useState(true);
  const [notifyLowCredits, setNotifyLowCredits] = useState(true);
  const [notifyProductUpdates, setNotifyProductUpdates] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showBuyCredits, setShowBuyCredits] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      const response = await fetch("/api/clinic/settings");
      if (response.ok) {
        const data = await response.json();
        setClinic(data.clinic);
        setTransactions(data.transactions || []);

        // Populate form
        setClinicName(data.clinic.clinic_name || "");
        setEmail(data.clinic.email || "");
        setPhone(data.clinic.phone || "");
        setWebsite(data.clinic.website || "");
        setNotifyLinkViewed(data.clinic.notify_link_viewed ?? true);
        setNotifyWeeklySummary(data.clinic.notify_weekly_summary ?? true);
        setNotifyLowCredits(data.clinic.notify_low_credits ?? true);
        setNotifyProductUpdates(data.clinic.notify_product_updates ?? false);
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error);
      toast.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  }

  async function saveProfile() {
    setIsSaving(true);
    try {
      const response = await fetch("/api/clinic/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinic_name: clinicName,
          phone,
          website,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setClinic(data.clinic);
        toast.success("Profile updated successfully");
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid file type. Only JPEG, PNG, WebP, and SVG are allowed.');
      return;
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error('File is too large. Maximum size is 2MB.');
      return;
    }

    setIsUploadingLogo(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/clinic/logo", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setClinic(prev => prev ? { ...prev, logo_url: data.logo_url } : null);
        toast.success("Logo uploaded successfully");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to upload logo");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload logo");
    } finally {
      setIsUploadingLogo(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  async function handleLogoDelete() {
    if (!clinic?.logo_url) return;

    setIsUploadingLogo(true);
    try {
      const response = await fetch("/api/clinic/logo", {
        method: "DELETE",
      });

      if (response.ok) {
        setClinic(prev => prev ? { ...prev, logo_url: null } : null);
        toast.success("Logo removed");
      } else {
        toast.error("Failed to remove logo");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to remove logo");
    } finally {
      setIsUploadingLogo(false);
    }
  }

  async function saveNotifications() {
    setIsSaving(true);
    try {
      const response = await fetch("/api/clinic/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notify_link_viewed: notifyLinkViewed,
          notify_weekly_summary: notifyWeeklySummary,
          notify_low_credits: notifyLowCredits,
          notify_product_updates: notifyProductUpdates,
        }),
      });

      if (response.ok) {
        toast.success("Notification preferences saved");
      } else {
        toast.error("Failed to save preferences");
      }
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to save preferences");
    } finally {
      setIsSaving(false);
    }
  }

  async function changePassword() {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (currentPassword === newPassword) {
      toast.error("New password must be different from current password");
      return;
    }

    setIsChangingPassword(true);
    try {
      const supabase = createClient();

      // Verify current password
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: clinic!.email,
        password: currentPassword,
      });

      if (signInError) {
        toast.error("Current password is incorrect");
        return;
      }

      // Update to new password
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        toast.error(updateError.message || "Failed to update password");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
      toast.success("Password updated successfully");
    } catch (error) {
      console.error("Password change error:", error);
      toast.error("An unexpected error occurred");
    } finally {
      setIsChangingPassword(false);
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getPlanDetails = (plan: string) => {
    const plans: Record<string, { name: string; price: string; credits: number }> = {
      starter: { name: "Starter", price: "$29", credits: 50 },
      professional: { name: "Professional", price: "$59", credits: 150 },
      clinic: { name: "Clinic", price: "$99", credits: 400 },
    };
    return plans[plan] || null;
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="p-4 lg:p-6 text-center">
        <p className="text-muted-foreground">Failed to load settings</p>
      </div>
    );
  }

  const planDetails = clinic.last_purchase_plan
    ? getPlanDetails(clinic.last_purchase_plan)
    : null;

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
          <TabsTrigger value="security">
            <Shield className="size-4 mr-2" />
            Security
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
                  {clinic.logo_url ? (
                    <AvatarImage src={clinic.logo_url} alt={clinic.clinic_name} />
                  ) : null}
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    {getInitials(clinic.clinic_name)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logo-upload"
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploadingLogo}
                    >
                      {isUploadingLogo ? (
                        <Loader2 className="size-4 mr-2 animate-spin" />
                      ) : (
                        <Upload className="size-4 mr-2" />
                      )}
                      {clinic.logo_url ? "Change Logo" : "Upload Logo"}
                    </Button>
                    {clinic.logo_url && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleLogoDelete}
                        disabled={isUploadingLogo}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Recommended: 200x200px, PNG, JPG or WebP (max 2MB)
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
                    disabled
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">
                    Email cannot be changed
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="www.yourclinic.com"
                  />
                </div>
              </div>

              <Button
                onClick={saveProfile}
                disabled={isSaving}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isSaving ? (
                  <Loader2 className="size-4 mr-2 animate-spin" />
                ) : (
                  <Save className="size-4 mr-2" />
                )}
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
                  <div
                    className="size-10 rounded-lg"
                    style={{ backgroundColor: clinic.primary_color || "#2563EB" }}
                  />
                  <Input
                    value={clinic.primary_color || "#2563EB"}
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
              <CardTitle className="text-lg">Credits & Billing</CardTitle>
              <CardDescription>
                Manage your credit balance and purchase history
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground">
                    Credits Remaining
                  </p>
                  <p className="text-2xl font-semibold text-foreground">
                    {clinic.credits}
                    <span className="text-sm font-normal text-muted-foreground ml-1">
                      / 400
                    </span>
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground">Last Purchased Plan</p>
                  {planDetails ? (
                    <p className="text-2xl font-semibold text-foreground">
                      {planDetails.name}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        {planDetails.credits} credits &middot; {planDetails.price}
                      </span>
                    </p>
                  ) : (
                    <p className="text-lg font-medium text-muted-foreground">
                      No purchases yet
                    </p>
                  )}
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground">Account Status</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={clinic.status === "active" ? "bg-accent" : "bg-yellow-500"}>
                      {clinic.status === "active" ? "Active" : clinic.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <Button className="w-full sm:w-auto" onClick={() => setShowBuyCredits(true)}>
                <CreditCard className="size-4 mr-2" />
                Buy More Credits
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No payment history yet
                </p>
              ) : (
                <div className="space-y-3">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between py-3 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {transaction.credits_purchased} credits
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(transaction.created_at), "MMM d, yyyy")}
                        </p>
                      </div>
                      <p className="font-medium text-foreground">
                        ${(transaction.amount / 100).toFixed(0)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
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
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-foreground">Link viewed</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified when a patient views their care instructions
                  </p>
                </div>
                <Switch
                  checked={notifyLinkViewed}
                  onCheckedChange={setNotifyLinkViewed}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-foreground">Weekly summary</p>
                  <p className="text-sm text-muted-foreground">
                    Receive a weekly report of your link activity
                  </p>
                </div>
                <Switch
                  checked={notifyWeeklySummary}
                  onCheckedChange={setNotifyWeeklySummary}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-foreground">Low credits alert</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified when credits are running low
                  </p>
                </div>
                <Switch
                  checked={notifyLowCredits}
                  onCheckedChange={setNotifyLowCredits}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-foreground">Product updates</p>
                  <p className="text-sm text-muted-foreground">
                    Learn about new features and improvements
                  </p>
                </div>
                <Switch
                  checked={notifyProductUpdates}
                  onCheckedChange={setNotifyProductUpdates}
                />
              </div>

              <Separator />

              <Button
                onClick={saveNotifications}
                disabled={isSaving}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isSaving ? (
                  <Loader2 className="size-4 mr-2 animate-spin" />
                ) : (
                  <Save className="size-4 mr-2" />
                )}
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Change Password</CardTitle>
              <CardDescription>
                Update your account password. You will need your current password to make changes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    disabled={isChangingPassword}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    tabIndex={-1}
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="size-4 text-muted-foreground" />
                    ) : (
                      <Eye className="size-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    disabled={isChangingPassword}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    tabIndex={-1}
                  >
                    {showNewPassword ? (
                      <EyeOff className="size-4 text-muted-foreground" />
                    ) : (
                      <Eye className="size-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Minimum 8 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    disabled={isChangingPassword}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4 text-muted-foreground" />
                    ) : (
                      <Eye className="size-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Separator />

              <Button
                onClick={changePassword}
                disabled={isChangingPassword || !currentPassword || !newPassword || !confirmPassword}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isChangingPassword ? (
                  <Loader2 className="size-4 mr-2 animate-spin" />
                ) : (
                  <Shield className="size-4 mr-2" />
                )}
                Update Password
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <BuyCreditsModal open={showBuyCredits} onOpenChange={setShowBuyCredits} currentCredits={clinic?.credits || 0} />
    </div>
  );
}
