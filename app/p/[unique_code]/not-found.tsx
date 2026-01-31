import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]">
                        <Heart className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-gray-900">Postcare</span>
                </div>

                {/* 404 Message */}
                <div className="space-y-2">
                    <h1 className="text-6xl font-bold text-gray-300">404</h1>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Care Guide Not Found
                    </h2>
                    <p className="text-gray-600">
                        This care guide link doesn&apos;t exist or has been deactivated.
                    </p>
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-4">
                    <p className="text-sm text-gray-500">
                        If you believe this is a mistake, please contact your clinic.
                    </p>
                    <Button asChild>
                        <Link href="/">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Go to Homepage
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
