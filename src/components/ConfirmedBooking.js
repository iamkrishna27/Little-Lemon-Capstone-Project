import "./ConfirmedBooking.css";

function ConfirmedBooking({ onBackToBooking }) {
  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">🎉</div>
        <h1>Booking Confirmed!</h1>
        <p>Your table has been reserved successfully.</p>
        <div className="confirmation-details">
          <p>A confirmation email has been sent to your inbox.</p>
          <p className="highlight">We look forward to serving you!</p>
        </div>
        <button 
          className="home-btn"
          onClick={onBackToBooking}
        >
          Make Another Reservation
        </button>
      </div>
    </div>
  );
}

export default ConfirmedBooking;