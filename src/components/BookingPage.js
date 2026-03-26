import BookingForm from "./BookingForm";
import "./BookingPage.css";

function BookingPage({ onBookingConfirm }) {
  return (
    <div className="booking-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="restaurant-name">
            <span className="leaf-icon">🌿</span>
            Little Lemon
          </h1>
          <p className="tagline">Experience Mediterranean Magic</p>
        </div>
      </div>
      
      <div className="booking-container">
        <div className="booking-header">
          <h2>Reserve Your Table</h2>
          <p className="booking-subtitle">
            Join us for an unforgettable dining experience
          </p>
        </div>
        <BookingForm onBookingConfirm={onBookingConfirm} />
        
        <div className="features">
          <div className="feature">
            <span className="feature-icon">⭐</span>
            <span>Michelin Guide 2024</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🍷</span>
            <span>Curated Wine Selection</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👨‍🍳</span>
            <span>Celebrity Chef</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;