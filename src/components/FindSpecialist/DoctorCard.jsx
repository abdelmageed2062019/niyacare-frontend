import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Heart,
  Brain,
  Baby,
  Bone,
  Activity,
  Eye,
  Stethoscope,
  MapPin,
  Star,
  Calendar,
  Clock,
  Phone,
  Mail,
  Award,
  Shield,
} from "lucide-react";

export function DoctorCard({ doctor, onBookAppointment }) {
  const getSpecialtyIcon = (specialty) => {
    const specialtyMap = {
      Cardiologist: <Heart className="w-5 h-5" />,
      Neurologist: <Brain className="w-5 h-5" />,
      Pediatrician: <Baby className="w-5 h-5" />,
      Orthopedist: <Bone className="w-5 h-5" />,
      Dermatologist: <Activity className="w-5 h-5" />,
      Ophthalmologist: <Eye className="w-5 h-5" />,
    };
    return specialtyMap[specialty] || <Stethoscope className="w-5 h-5" />;
  };

  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Doctor Info */}
          <div className="md:col-span-2 space-y-4 flex flex-col justify-around">
            <div className="flex items-start space-x-4">
              <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                <AvatarFallback className="text-lg font-bold bg-gradient-to-r from-blue-600 to-green-600 text-white">
                  {doctor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {doctor.name}
                  </h3>
                  {doctor.doctorInfo.availableToday && (
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      Available Today
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    {getSpecialtyIcon(doctor.doctorInfo.specialty.name)}
                    <span>{doctor.doctorInfo.specialty.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4" />
                    <span>{doctor.doctorInfo.experience} years exp.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{doctor.address || "Unknown"} </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>{doctor.doctorInfo.hospital}</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {doctor.doctorInfo.about ||
                  doctor.doctorInfo.biography ||
                  "No information available."}
              </p>
              <div className="flex flex-wrap gap-2">
                {(doctor.doctorInfo.specializations || []).map(
                  (spec, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {spec}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Booking Info */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  ${doctor.doctorInfo.consultationFee}
                </div>
                <div className="text-sm text-gray-600">Consultation Fee</div>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">Next Available:</span>
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {doctor.doctorInfo.nextAvailable || "Not available"}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                onClick={() => onBookAppointment(doctor)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="text-xs">
                  <Phone className="w-3 h-3 mr-1" />
                  Call
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <Mail className="w-3 h-3 mr-1" />
                  Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
