"use client";
import React, { useCallback, useEffect, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { BusinessBookedSlot, createNewBooking } from "@/app/services/GlobalApi";
import { signIn, useSession } from "next-auth/react";
import { toast } from "sonner";
import { startOfDay } from "date-fns";
import { formatBookingDate } from "@/lib/bookingDate";

// 10:00 AM to 6:30 PM in half-hour slots (12:00 is noon, so PM).
const TIME_SLOTS = [
  ...[10, 11].flatMap((h) => [`${h}:00 AM`, `${h}:30 AM`]),
  ...[12, 1, 2, 3, 4, 5, 6].flatMap((h) => [`${h}:00 PM`, `${h}:30 PM`]),
];

const BookingSection = ({ children, business }) => {
  const [date, setDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [bookedSlot, setBookedSlot] = useState([]);
  const [saving, setSaving] = useState(false);
  const { data } = useSession();

  // The slots already taken for this business on the chosen day.
  const loadBookedSlots = useCallback(() => {
    if (!date || !business?.id) return;
    BusinessBookedSlot(business.id, formatBookingDate(date))
      .then((resp) => setBookedSlot(resp?.bookings ?? []))
      .catch(() => setBookedSlot([]));
  }, [date, business?.id]);

  useEffect(() => {
    loadBookedSlots();
  }, [loadBookedSlots]);

  const saveBooking = () => {
    if (!data?.user) {
      signIn("descope");
      return;
    }
    setSaving(true);
    createNewBooking(
      business.id,
      formatBookingDate(date),
      selectedTime,
      data.user.email,
      data.user.name
    )
      .then(() => {
        toast("Service booked successfully!");
        setSelectedTime("");
        loadBookedSlots();
      })
      .catch(() => toast("Something went wrong creating the booking. Try again."))
      .finally(() => setSaving(false));
  };

  const isSlotBooked = (time) => bookedSlot.some((item) => item.time === time);

  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>{children}</SheetTrigger>
        <SheetContent className="overflow-auto" side="top">
          <SheetHeader>
            <SheetTitle>Book a Service</SheetTitle>
            <SheetDescription asChild>
              <div>
                <p>Select a date and a time slot to book a service</p>
                <div className="flex flex-col md:flex-row gap-5">
                  {/* Date Picker */}
                  <div className="flex flex-col gap-5 items-baseline">
                    <h2 className="my-5 font-bold">Select Date</h2>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(d) => {
                        setDate(d);
                        setSelectedTime("");
                      }}
                      disabled={{ before: startOfDay(new Date()) }}
                      className="rounded-md border"
                    />
                  </div>
                  {/* Time Slot Picker */}
                  <div>
                    <h2 className="my-5 font-bold mb-9">Select Time Slot</h2>
                    <div className="grid grid-cols-3 gap-3">
                      {TIME_SLOTS.map((time) => (
                        <Button
                          key={time}
                          disabled={isSlotBooked(time)}
                          variant="outline"
                          className={`border rounded-full p-2 px-3 hover:bg-primary hover:text-white ${
                            selectedTime === time ? "bg-primary text-white" : ""
                          }`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SheetDescription>
          </SheetHeader>
          <SheetFooter className="mt-5">
            <div className="flex gap-5">
              <SheetClose asChild>
                <Button variant="destructive">Cancel</Button>
              </SheetClose>
              <SheetClose asChild>
                <Button
                  onClick={saveBooking}
                  disabled={!(selectedTime && date) || saving}
                >
                  Book
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default BookingSection;
