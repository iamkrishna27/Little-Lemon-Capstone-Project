import { useState } from "react";
import "./BookingForm.css";

function BookingForm({ onBookingConfirm }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday"
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.date) {
      newErrors.date = "Please select a date";
    }
    
    if (!formData.time) {
      newErrors.time = "Please select a time";
    }
    
    if (formData.guests < 1 || formData.guests > 20) {
      newErrors.guests = "Guests must be between 1 and 20";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    
    // Call the parent callback to show confirmation
    if (onBookingConfirm) {
      onBookingConfirm();
    } else {
      alert("Booking Confirmed! 🎉");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="form-group">
        <label htmlFor="date">
          <span className="label-icon">📅</span>
          Choose Date
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          required
          onChange={handleChange}
          className={errors.date ? "error" : ""}
          min={new Date().toISOString().split('T')[0]}
        />
        {errors.date && <span className="error-message">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="time">
          <span className="label-icon">⏰</span>
          Choose Time
        </label>
        <select 
          id="time"
          name="time" 
          value={formData.time}
          required 
          onChange={handleChange}
          className={errors.time ? "error" : ""}
        >
          <option value="">Select a time</option>
          <option value="17:00">17:00 - Early Evening</option>
          <option value="18:00">18:00 - Sunset Hour</option>
          <option value="19:00">19:00 - Dinner Rush</option>
          <option value="20:00">20:00 - Prime Time</option>
          <option value="21:00">21:00 - Late Dinner</option>
        </select>
        {errors.time && <span className="error-message">{errors.time}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="guests">
          <span className="label-icon">👥</span>
          Number of Guests
        </label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="20"
          value={formData.guests}
          onChange={handleChange}
          className={errors.guests ? "error" : ""}
        />
        <span className="field-hint">Maximum 20 guests per reservation</span>
        {errors.guests && <span className="error-message">{errors.guests}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">
          <span className="label-icon">🎉</span>
          Occasion
        </label>
        <select 
          id="occasion"
          name="occasion" 
          value={formData.occasion}
          onChange={handleChange}
        >
          <option value="Birthday">🎂 Birthday Celebration</option>
          <option value="Anniversary">💝 Anniversary</option>
          <option value="Business">💼 Business Dinner</option>
          <option value="Romantic">🌹 Romantic Date</option>
          <option value="Other">✨ Other Special Occasion</option>
        </select>
      </div>

      <button 
        type="submit" 
        className="submit-btn"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="spinner"></span>
            Booking...
          </>
        ) : (
          <>
            <span>🍽️</span>
            Book Your Table
          </>
        )}
      </button>
    </form>
  );
}

export default BookingForm;