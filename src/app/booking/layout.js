import { Suspense } from "react";

export const metadata = {
  title: "Booking | Apna Driver",
  description:
    "Submit your vehicle booking with Apna Driver. Choose cars, buses, or canters and we will confirm a vetted driver.",
};

export default function BookingLayout({ children }) {
  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
}

