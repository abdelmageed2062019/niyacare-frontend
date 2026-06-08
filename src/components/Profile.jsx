import { useAuth } from "../contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Heart,
  Shield,
  Stethoscope,
  Mail,
  Phone,
  MapPin,
  User,
  LogOut,
  Edit,
} from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen mt-20 flex items-center justify-center">
        <Card className="p-8 text-center">
          <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">You are not logged in.</p>
        </Card>
      </div>
    );
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case "ADMIN":
        return <Shield className="w-5 h-5" />;
      case "DOCTOR":
        return <Stethoscope className="w-5 h-5" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "ADMIN":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "DOCTOR":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const getRoleTitle = (role) => {
    switch (role) {
      case "ADMIN":
        return "Administrator";
      case "DOCTOR":
        return "Healthcare Provider";
      default:
        return "Patient";
    }
  };

  const getInitials = (name) => {
    if (!name || typeof name !== "string") {
      return "U";
    }
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen mt-20 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Profile Card */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                <AvatarFallback className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 text-white">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-2">
                <CardTitle className="text-2xl text-gray-900">
                  {user.name || "User"}
                </CardTitle>
                <Badge
                  className={`${getRoleColor(user.role)} font-medium px-3 py-1`}
                >
                  <div className="flex items-center gap-2">
                    {getRoleIcon(user.role)}
                    {getRoleTitle(user.role)}
                  </div>
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <Separator />

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5" />
                Contact Information
              </h3>

              <div className="grid gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="font-medium text-gray-900">
                      {user.email || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Phone Number</p>
                    <p className="font-medium text-gray-900">
                      {user.phone || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="font-medium text-gray-900">
                      {user.address || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Personal Details
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Gender</p>
                  <p className="font-medium text-gray-900">
                    {user.gender || "Not specified"}
                  </p>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">User ID</p>
                  <p className="font-medium text-gray-900 font-mono">
                    #{user.id || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1 border-gray-300 hover:bg-gray-50"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>

              <Button
                onClick={logout}
                variant="outline"
                className="flex-1 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>
            © 2025 HealthCare Portal. Your health information is secure and
            protected.
          </p>
        </div>
      </div>
    </div>
  );
}
