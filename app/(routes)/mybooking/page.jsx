"use client";
import React, { useCallback, useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BookingHistoryList from "@/components/BookingHistoryList";
import { GetUserBookingHistory, safeRead } from "@/app/services/GlobalApi";
import { signIn, useSession } from "next-auth/react";
import { isUpcoming } from "@/lib/bookingDate";

const MyBooking = () => {
  const { data, status } = useSession();
  const [bookingHistory, setBookingHistory] = useState([]);

  useEffect(() => {
    if (status === "unauthenticated") signIn("descope");
  }, [status]);

  const loadBookings = useCallback(() => {
    if (!data?.user?.email) return;
    safeRead(GetUserBookingHistory(data.user.email)).then((resp) =>
      setBookingHistory(resp.bookings ?? [])
    );
  }, [data?.user?.email]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  // Dates are stored as "dd-MMM-yyyy" text; today or later is upcoming.
  const booked = bookingHistory.filter((item) => isUpcoming(item.date));
  const completed = bookingHistory.filter((item) => !isUpcoming(item.date));

  return (
    <div className="my-10 mx-5 md:mx-36">
      <h2 className="font-bold text-[20px] my-2">My Bookings</h2>
      <Tabs defaultValue="booked" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="booked">Booked</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="booked">
          <BookingHistoryList
            bookingHistory={booked}
            type="booked"
            onChange={loadBookings}
          />
        </TabsContent>
        <TabsContent value="completed">
          <BookingHistoryList bookingHistory={completed} type="completed" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MyBooking;
