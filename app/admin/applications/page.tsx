"use client";

import { useState, useEffect } from "react";
import {
    Search,
    MoreHorizontal,
    FileText,
    Mail,
    Phone,
    Globe,
    CheckCircle,
    XCircle,
    Clock,
    Loader2,
    ExternalLink,
    UserPlus,
    Key,
    Eye,
    EyeOff,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { formatDistanceToNow, format } from "date-fns";
import { toast } from "sonner";

interface Application {
    id: string;
    clinic_name: string;
    contact_name: string;
    email: string;
    phone: string;
    website: string;
    social_media: string | null;
    patients_per_month: string;
    selected_package: string;
    status: string;
    notes: string | null;
    created_at: string;
}

export default function ApplicationsPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);

    // Create account modal state
    const [createAccountApp, setCreateAccountApp] = useState<Application | null>(null);
    const [accountPassword, setAccountPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isCreatingAccount, setIsCreatingAccount] = useState(false);

    useEffect(() => {
        fetchApplications();
    }, []);

    async function fetchApplications() {
        try {
            const response = await fetch("/api/admin/applications");
            if (response.ok) {
                const data = await response.json();
                setApplications(data.applications || []);
            }
        } catch (error) {
            console.error("Failed to fetch applications:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const updateStatus = async (id: string, status: string) => {
        try {
            const response = await fetch(`/api/admin/applications/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });

            if (response.ok) {
                setApplications((prev) =>
                    prev.map((app) => (app.id === id ? { ...app, status } : app))
                );
                if (selectedApp?.id === id) {
                    setSelectedApp({ ...selectedApp, status });
                }
                toast.success(`Application ${status}`);
            }
        } catch (error) {
            console.error("Failed to update status:", error);
            toast.error("Failed to update status");
        }
    };

    // Generate a cryptographically secure random password
    const generatePassword = () => {
        const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
        const array = new Uint8Array(14);
        crypto.getRandomValues(array);
        const password = Array.from(array, (byte) => chars[byte % chars.length]).join('');
        setAccountPassword(password);
    };

    // Create clinic account
    const handleCreateAccount = async () => {
        if (!createAccountApp || !accountPassword) return;

        if (accountPassword.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }

        setIsCreatingAccount(true);
        try {
            const response = await fetch("/api/admin/create-clinic", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    applicationId: createAccountApp.id,
                    email: createAccountApp.email,
                    password: accountPassword,
                    clinicName: createAccountApp.clinic_name,
                    plan: createAccountApp.selected_package,
                    phone: createAccountApp.phone,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Clinic account created! Welcome email sent.");
                // Update local state
                setApplications((prev) =>
                    prev.map((app) =>
                        app.id === createAccountApp.id
                            ? { ...app, status: "account_created" }
                            : app
                    )
                );
                setCreateAccountApp(null);
                setAccountPassword("");
            } else {
                toast.error(data.error || "Failed to create account");
            }
        } catch (error) {
            console.error("Failed to create account:", error);
            toast.error("Failed to create account");
        } finally {
            setIsCreatingAccount(false);
        }
    };

    if (isLoading) {
        return (
            <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
                <Loader2 className="size-8 animate-spin text-primary" />
            </div>
        );
    }

    const filteredApplications = applications.filter((app) => {
        const matchesSearch =
            app.clinic_name.toLowerCase().includes(search.toLowerCase()) ||
            app.email.toLowerCase().includes(search.toLowerCase()) ||
            app.contact_name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === "all" || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const pendingCount = applications.filter((a) => a.status === "pending").length;
    const approvedCount = applications.filter((a) => a.status === "approved").length;
    const accountCreatedCount = applications.filter((a) => a.status === "account_created").length;
    const rejectedCount = applications.filter((a) => a.status === "rejected").length;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending":
                return (
                    <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                        <Clock className="size-3 mr-1" />
                        Pending
                    </Badge>
                );
            case "approved":
                return (
                    <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                        <CheckCircle className="size-3 mr-1" />
                        Approved
                    </Badge>
                );
            case "account_created":
                return (
                    <Badge className="bg-accent/10 text-accent border-accent/20">
                        <UserPlus className="size-3 mr-1" />
                        Account Created
                    </Badge>
                );
            case "rejected":
                return (
                    <Badge variant="destructive">
                        <XCircle className="size-3 mr-1" />
                        Rejected
                    </Badge>
                );
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-semibold text-foreground">Applications</h1>
                <p className="text-muted-foreground">
                    Review and manage clinic registration applications
                </p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-5">
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="size-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-foreground">
                                {applications.length}
                            </p>
                            <p className="text-sm text-muted-foreground">Total</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-yellow-500/10">
                            <Clock className="size-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-foreground">
                                {pendingCount}
                            </p>
                            <p className="text-sm text-muted-foreground">Pending</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-blue-500/10">
                            <CheckCircle className="size-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-foreground">
                                {approvedCount}
                            </p>
                            <p className="text-sm text-muted-foreground">Approved</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                            <UserPlus className="size-5 text-accent" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-foreground">
                                {accountCreatedCount}
                            </p>
                            <p className="text-sm text-muted-foreground">Active</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-destructive/10">
                            <XCircle className="size-5 text-destructive" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-foreground">
                                {rejectedCount}
                            </p>
                            <p className="text-sm text-muted-foreground">Rejected</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                        placeholder="Search applications..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-44">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="account_created">Account Created</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Table */}
            <Card>
                <CardContent className="p-0">
                    {filteredApplications.length === 0 ? (
                        <div className="p-8 text-center">
                            <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="font-medium text-foreground mb-1">
                                {search || statusFilter !== "all"
                                    ? "No applications found"
                                    : "No applications yet"}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Applications will appear here when clinics submit the signup form.
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="pl-6">Clinic</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Package</TableHead>
                                    <TableHead>Submitted</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="pr-6 text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredApplications.map((app) => (
                                    <TableRow key={app.id}>
                                        <TableCell className="pl-6">
                                            <div>
                                                <p className="font-medium">{app.clinic_name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {app.patients_per_month} patients/month
                                                </p>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="text-sm">{app.contact_name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {app.email}
                                                </p>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className="capitalize">
                                                {app.selected_package}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            {formatDistanceToNow(new Date(app.created_at), {
                                                addSuffix: true,
                                            })}
                                        </TableCell>
                                        <TableCell>{getStatusBadge(app.status)}</TableCell>
                                        <TableCell className="pr-6 text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="size-8">
                                                        <MoreHorizontal className="size-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => setSelectedApp(app)}>
                                                        View Details
                                                    </DropdownMenuItem>
                                                    {app.status === "pending" && (
                                                        <>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => updateStatus(app.id, "approved")}
                                                                className="text-blue-600"
                                                            >
                                                                <CheckCircle className="size-4 mr-2" />
                                                                Approve
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => updateStatus(app.id, "rejected")}
                                                                className="text-destructive"
                                                            >
                                                                <XCircle className="size-4 mr-2" />
                                                                Reject
                                                            </DropdownMenuItem>
                                                        </>
                                                    )}
                                                    {app.status === "approved" && (
                                                        <>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => {
                                                                    setCreateAccountApp(app);
                                                                    generatePassword();
                                                                }}
                                                                className="text-accent"
                                                            >
                                                                <UserPlus className="size-4 mr-2" />
                                                                Create Account
                                                            </DropdownMenuItem>
                                                        </>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            {/* Detail Dialog */}
            <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{selectedApp?.clinic_name}</DialogTitle>
                        <DialogDescription>Application Details</DialogDescription>
                    </DialogHeader>
                    {selectedApp && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                {getStatusBadge(selectedApp.status)}
                                <span className="text-sm text-muted-foreground">
                                    Submitted {format(new Date(selectedApp.created_at), "MMM d, yyyy 'at' h:mm a")}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground">Contact Name</p>
                                    <p className="font-medium">{selectedApp.contact_name}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground">Package</p>
                                    <Badge variant="secondary" className="capitalize">
                                        {selectedApp.selected_package}
                                    </Badge>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                    <Mail className="size-4 text-muted-foreground" />
                                    <a href={`mailto:${selectedApp.email}`} className="text-primary hover:underline">
                                        {selectedApp.email}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="size-4 text-muted-foreground" />
                                    <a href={`tel:${selectedApp.phone}`} className="hover:underline">
                                        {selectedApp.phone}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Globe className="size-4 text-muted-foreground" />
                                    <a
                                        href={selectedApp.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline flex items-center gap-1"
                                    >
                                        {selectedApp.website}
                                        <ExternalLink className="size-3" />
                                    </a>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Patients per Month</p>
                                <p className="font-medium">{selectedApp.patients_per_month}</p>
                            </div>

                            {selectedApp.social_media && (
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground">Social Media</p>
                                    <p className="font-medium">{selectedApp.social_media}</p>
                                </div>
                            )}

                            {selectedApp.status === "pending" && (
                                <div className="flex gap-2 pt-2">
                                    <Button
                                        onClick={() => updateStatus(selectedApp.id, "approved")}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                                    >
                                        <CheckCircle className="size-4 mr-2" />
                                        Approve
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        onClick={() => updateStatus(selectedApp.id, "rejected")}
                                        className="flex-1"
                                    >
                                        <XCircle className="size-4 mr-2" />
                                        Reject
                                    </Button>
                                </div>
                            )}

                            {selectedApp.status === "approved" && (
                                <div className="pt-2">
                                    <Button
                                        onClick={() => {
                                            setSelectedApp(null);
                                            setCreateAccountApp(selectedApp);
                                            generatePassword();
                                        }}
                                        className="w-full bg-accent hover:bg-accent/90"
                                    >
                                        <UserPlus className="size-4 mr-2" />
                                        Create Account
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Create Account Dialog */}
            <Dialog open={!!createAccountApp} onOpenChange={() => {
                setCreateAccountApp(null);
                setAccountPassword("");
            }}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Create Clinic Account</DialogTitle>
                        <DialogDescription>
                            Create login credentials for {createAccountApp?.clinic_name}
                        </DialogDescription>
                    </DialogHeader>
                    {createAccountApp && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Email (Username)</Label>
                                <Input
                                    value={createAccountApp.email}
                                    disabled
                                    className="bg-muted"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <div className="flex gap-2">
                                    <div className="relative flex-1">
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={accountPassword}
                                            onChange={(e) => setAccountPassword(e.target.value)}
                                            placeholder="Enter password"
                                            className="pr-10"
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="absolute right-0 top-0 h-full px-3"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="size-4" />
                                            ) : (
                                                <Eye className="size-4" />
                                            )}
                                        </Button>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={generatePassword}
                                    >
                                        <Key className="size-4 mr-2" />
                                        Generate
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Minimum 8 characters. A welcome email will be sent to the clinic.
                                </p>
                            </div>

                            <div className="rounded-lg bg-muted p-3 space-y-1">
                                <p className="text-sm font-medium">Account Details:</p>
                                <p className="text-sm text-muted-foreground">
                                    Clinic: {createAccountApp.clinic_name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Plan: {createAccountApp.selected_package}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Starting Credits: 50
                                </p>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setCreateAccountApp(null);
                                setAccountPassword("");
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleCreateAccount}
                            disabled={isCreatingAccount || !accountPassword || accountPassword.length < 8}
                            className="bg-accent hover:bg-accent/90"
                        >
                            {isCreatingAccount ? (
                                <>
                                    <Loader2 className="size-4 mr-2 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <UserPlus className="size-4 mr-2" />
                                    Create Account
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
