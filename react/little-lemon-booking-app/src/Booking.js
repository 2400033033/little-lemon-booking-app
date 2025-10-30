import React, { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", guests: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.email || !form.email.includes("@")) newErrors.email = "Valid email required";
    if (!form.date) newErrors.date = "Select a date";
    if (!form.time) newErrors.time = "Select a time";
    if (!form.guests || Number(form.guests) <= 0) newErrors.guests = "Guests must be at least 1";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Booking confirmed! 🍋");
      // TODO: send to backend or save
      setForm({ name: "", email: "", date: "", time: "", guests: "" });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form" aria-label="Table Booking Form" noValidate>
      <label htmlFor="name">Full Name:</label>
      <input id="name" name="name" value={form.name} onChange={handleChange} aria-required="true" />
      {errors.name && <span className="error">{errors.name}</span>}

      <label htmlFor="email">Email Address:</label>
      <input id="email" name="email" type="email" value={form.email} onChange={handleChange} aria-required="true" />
      {errors.email && <span className="error">{errors.email}</span>}

      <label htmlFor="date">Date:</label>
      <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
      {errors.date && <span className="error">{errors.date}</span>}

      <label htmlFor="time">Time:</label>
      <input id="time" name="time" type="time" value={form.time} onChange={handleChange} />
      {errors.time && <span className="error">{errors.time}</span>}

      <label htmlFor="guests">Number of Guests:</label>
      <input id="guests" name="guests" type="number" min="1" value={form.guests} onChange={handleChange} />
      {errors.guests && <span className="error">{errors.guests}</span>}

      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;
