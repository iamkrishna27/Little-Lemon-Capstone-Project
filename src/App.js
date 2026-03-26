import { useState } from "react";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";

function App() {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleBookingConfirm = () => {
    setIsConfirmed(true);
  };

  const handleBackToBooking = () => {
    setIsConfirmed(false);
  };

  return (
    <div className="App">
      {!isConfirmed ? (
        <BookingPage onBookingConfirm={handleBookingConfirm} />
      ) : (
        <ConfirmedBooking onBackToBooking={handleBackToBooking} />
      )}
    </div>
  );
}

export default App;