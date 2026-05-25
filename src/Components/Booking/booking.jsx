
// Booking.js
import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./booking.css";
import InputMask from "react-input-mask";

const Booking = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const emailRef = useRef(null);

  const [phone, setPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [people, setPeople] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  const validateEmail = (value) => {
  const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!re.test(value.toLowerCase())) {
    setEmailError("Please enter a valid email address.");
    return false;
  }
  setEmailError("");
  return true;
};

const handleEmailBlur = () => {
  // only trap focus if there's something to check and it's invalid
  if (email.trim() !== "" && !validateEmail(email)) {
    emailRef.current.focus();
  }
};

  const handleSubmit = async (event) => {
    event.preventDefault();
    // final check
    if (!validateEmail(email)) {
      emailRef.current.focus();
      return;
    }

    setResult("Sending...");
    const formData = new FormData();
    formData.append("access_key", "4abf3421-9ee3-40f8-82f3-3a67e3b28319");  // customer Access Key
    // formData.append("access_key", "90c650a1-f000-46a2-9b1f-0127c8fec237");  //test access key
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append(
      "selected_date",
      selectedDate ? selectedDate.toLocaleDateString() : ""
    );
    formData.append("people", people);
    formData.append("message", message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResult("Thanks! We'll follow up with you soon.");
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch {
      setResult("Network error. Please try again.");
    }
  };

  return (
    <div className="event-form-container" id="program">
      <h1>Group Inquiries</h1>
      <p>Planning a party or bringing a group? Send us a quick request!</p>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name*</label>
        <input
          type="text"
          id="name"
          name="name"
          maxLength={50}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="email">Email*</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          ref={emailRef}
          className={emailError ? "error" : ""}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={handleEmailBlur}
        />
        {emailError && <div className="error-text">{emailError}</div>}

        <label htmlFor="phone">Phone*</label>
<InputMask
  mask="+1 (999) 999-9999"
  maskChar="_"
  alwaysShowMask={true}
  value={phone}
  onChange={(e)=> setPhone(e.target.value)}
  // pass through the usual props
>
  {(inputProps) => (
    <input
      {...inputProps}
      type="tel"
      name="phone"
      id="phone"
      required
      title="Enter your phone as +1 (123) 456-7890"
      inputMode="numeric"
    />
  )}
</InputMask>

        <label>Select a Date*</label>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          minDate={new Date()}
          placeholderText="Click to select a date"
          className="custom-datepicker"
          required
        />
          <br></br>
        <label htmlFor="people">Number of People*</label>
        <input
  type="text"
  id="people"
  name="people"
  required
  inputMode="numeric"      // brings up the number‐pad on mobile
  maxLength={2}            // never more than 2 characters
  value={people}
  onChange={e => {
    const val = e.target.value;
    // only allow empty string or 1–2 digits
    if (/^\d{0,2}$/.test(val)) {
      setPeople(val);
    }
  }}
  pattern="\d{1,2}"        // extra HTML5 validation: must be 1–2 digits
  title="Enter 1 or 2 digit number"
/>

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Any details or questions?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit">Submit Inquiry</button>
        <span className="result-text">{result}</span>
      </form>
    </div>
  );
};

export default Booking;
