import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import Image from "next/image";
import React from "react";
import { deleteBooking } from "@/app/services/GlobalApi";
import { toast } from "sonner";

function BookingHistoryList({ bookingHistory, type, onChange }) {
  const cancelAppointment = (booking) => {
    deleteBooking(booking.id)
      .then(() => {
        toast("Booking cancelled.");
        onChange?.();
      })
      .catch(() => toast("Could not cancel the booking. Try again later."));
  };

  if (!bookingHistory.length) {
    return (
      <p className="text-gray-500 my-5">
        {type === "booked" ? "No upcoming bookings." : "No past bookings yet."}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {bookingHistory.map((booking) => (
        <div key={booking.id} className="border rounded-lg p-4 mb-5">
          <div className="flex gap-4">
            {booking?.businessList?.image?.[0]?.url && (
              <Image
                src={booking.businessList.image[0].url}
                alt={booking.businessList.name ?? "business"}
                width={120}
                height={120}
                className="rounded-lg object-cover"
              />
            )}
            <div className="flex flex-col gap-2">
              <h2 className="font-bold">{booking.businessList?.name}</h2>
              <h2 className="flex gap-2 text-primary">
                <User /> {booking.businessList?.contactPerson}
              </h2>
              <h2 className="flex gap-2 text-gray-500">
                <MapPin className="text-primary" />
                {booking.businessList?.address}
              </h2>
              <h2 className="flex gap-2 text-gray-500">
                <Calendar className="text-primary" />
                Service on: <span className="text-black">{booking.date}</span>
              </h2>
              <h2 className="flex gap-2 text-gray-500">
                <Clock className="text-primary" />
                Time: <span className="text-black">{booking.time}</span>
              </h2>
            </div>
          </div>
          {type === "booked" && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="mt-5 w-full">
                  Cancel Appointment
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This removes your booking with{" "}
                    {booking.businessList?.name} on {booking.date} at{" "}
                    {booking.time}.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep it</AlertDialogCancel>
                  <AlertDialogAction onClick={() => cancelAppointment(booking)}>
                    Cancel booking
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookingHistoryList;
