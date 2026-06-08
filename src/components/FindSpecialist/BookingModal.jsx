import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { X } from "lucide-react";

export function BookingModal({ doctor, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Book Appointment</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <Avatar className="w-16 h-16 mx-auto border-4 border-white shadow-lg">
              <AvatarFallback className="text-lg font-bold bg-gradient-to-r from-blue-600 to-green-600 text-white">
                {doctor.avatar}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-lg font-semibold">{doctor.name}</h3>
            <p className="text-gray-600">{doctor.specialty}</p>
          </div>
          <Separator />
          <div className="space-y-3">
            <p className="text-sm text-gray-600">
              You're about to book an appointment with {doctor.name}. Please
              confirm your booking details.
            </p>
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-blue-900">
                Next Available:
              </div>
              <div className="text-sm text-blue-700">
                {doctor.nextAvailable}
              </div>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
              onClick={onConfirm}
            >
              Confirm Booking
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
