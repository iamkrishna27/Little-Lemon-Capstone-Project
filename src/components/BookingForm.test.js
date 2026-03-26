import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form", () => {
  render(<BookingForm />);
  
  const dateInput = screen.getByLabelText(/Choose Date/i);
  expect(dateInput).toBeInTheDocument();
});