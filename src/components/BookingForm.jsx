import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Form.css";

const BookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();

    navigate(`/success/${id}`, {
      state: {
        ...form,
        bookingId: Math.floor(Math.random() * 900000) + 100000,
      }
    });
  };

  return (
    <div className="form-container">
      <h2>Book Your Seat</h2>

      <form onSubmit={submitHandler}>
        <input type="text" placeholder="Full Name" required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input type="email" placeholder="Email" required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input type="text" placeholder="Mobile" required
          value={form.mobile}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
};

export default BookingForm;
