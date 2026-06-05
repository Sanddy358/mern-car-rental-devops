import { CalendarDays, Car, CheckCircle2, Phone, UserRound } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const emptyForm = {
  carName: "",
  customerName: "",
  phone: "",
  pickupDate: "",
  returnDate: ""
};

function App() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [carsResponse, bookingsResponse] = await Promise.all([
          fetch(`${API_URL}/cars`),
          fetch(`${API_URL}/bookings`)
        ]);
        setCars(await carsResponse.json());
        setBookings(await bookingsResponse.json());
      } catch {
        setStatus("Backend is not reachable. Start the server and refresh.");
      }
    }

    loadData();
  }, []);

  const selectedCar = useMemo(
    () => cars.find((car) => car.name === form.carName),
    [cars, form.carName]
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submitBooking(event) {
    event.preventDefault();
    setStatus("Saving booking...");

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setBookings((current) => [data, ...current]);
      setForm(emptyForm);
      setStatus("Booking saved successfully.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">MERN Stack Demo</p>
          <h1>New Car Rental</h1>
          <p>
            Browse cars, choose dates, and create a booking that is saved in MongoDB.
          </p>
        </div>
        <form className="booking-panel" onSubmit={submitBooking}>
          <div className="panel-title">
            <CalendarDays size={22} />
            <h2>Book a Car</h2>
          </div>

          <label>
            Car
            <select name="carName" value={form.carName} onChange={updateField} required>
              <option value="">Choose a car</option>
              {cars.map((car) => (
                <option key={car.id} value={car.name}>
                  {car.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Name
            <div className="input-icon">
              <UserRound size={18} />
              <input
                name="customerName"
                value={form.customerName}
                onChange={updateField}
                placeholder="Your name"
                required
              />
            </div>
          </label>

          <label>
            Phone
            <div className="input-icon">
              <Phone size={18} />
              <input
                name="phone"
                value={form.phone}
                onChange={updateField}
                placeholder="Phone number"
                required
              />
            </div>
          </label>

          <div className="date-grid">
            <label>
              Pickup
              <input
                type="date"
                name="pickupDate"
                value={form.pickupDate}
                onChange={updateField}
                required
              />
            </label>
            <label>
              Return
              <input
                type="date"
                name="returnDate"
                value={form.returnDate}
                onChange={updateField}
                required
              />
            </label>
          </div>

          {selectedCar && (
            <p className="price-line">
              Selected: {selectedCar.type}, ${selectedCar.pricePerDay}/day
            </p>
          )}

          <button type="submit">
            <CheckCircle2 size={18} />
            Confirm Booking
          </button>
          {status && <p className="status">{status}</p>}
        </form>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <Car size={24} />
          <h2>Available Cars</h2>
        </div>
        <div className="car-grid">
          {cars.map((car) => (
            <article className="car-card" key={car.id}>
              <img src={car.image} alt={car.name} />
              <div>
                <h3>{car.name}</h3>
                <p>{car.type} • {car.seats} seats</p>
                <strong>${car.pricePerDay}/day</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2>Recent Bookings</h2>
        <div className="booking-list">
          {bookings.length === 0 ? (
            <p className="muted">No bookings yet.</p>
          ) : (
            bookings.map((booking) => (
              <article className="booking-row" key={booking._id}>
                <strong>{booking.carName}</strong>
                <span>{booking.customerName}</span>
                <span>{new Date(booking.pickupDate).toLocaleDateString()} to {new Date(booking.returnDate).toLocaleDateString()}</span>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
