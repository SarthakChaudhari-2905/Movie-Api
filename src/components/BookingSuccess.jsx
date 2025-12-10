import React from "react";
import { useLocation } from "react-router-dom";

const BookingSuccess = () => {
  const { state } = useLocation();

  return (
    <div style={{ padding: "40px", color: "#fff", background: "#000" }}>
      <h2>🎉 Booking Confirmed 🎉</h2>
      <p><b>Booking ID:</b> {state.bookingId}</p>
      <p><b>Name:</b> {state.name}</p>
      <p><b>Email:</b> {state.email}</p>
      <p><b>Mobile:</b> {state.mobile}</p>
    </div>
  );
};

export default BookingSuccess;
