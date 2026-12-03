import { format, isValid, parse, startOfDay } from "date-fns";

// Bookings store their date as text like "05-Dec-2026".
export const BOOKING_DATE_FORMAT = "dd-MMM-yyyy";

export const formatBookingDate = (date) => format(date, BOOKING_DATE_FORMAT);

export const parseBookingDate = (text) => {
  const d = parse(text ?? "", BOOKING_DATE_FORMAT, new Date());
  return isValid(d) ? d : null;
};

/** Today or later is "booked" (upcoming); before today is "completed". */
export const isUpcoming = (text, now = new Date()) => {
  const d = parseBookingDate(text);
  return !!d && d >= startOfDay(now);
};
