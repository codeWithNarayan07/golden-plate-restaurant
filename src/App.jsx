import { useState } from "react";
import "./App.css";

const foods = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burgers",
    price: 199,
    description: "Juicy patty, fresh lettuce and signature sauce.",
    emoji: "🍔",
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burgers",
    price: 249,
    description: "Double cheese with our special house dressing.",
    emoji: "🍔",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 299,
    description: "Tomato, mozzarella and fresh basil.",
    emoji: "🍕",
  },
  {
    id: 4,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 349,
    description: "Fresh vegetables and melted cheese.",
    emoji: "🍕",
  },
  {
    id: 5,
    name: "Alfredo Pasta",
    category: "Pasta",
    price: 269,
    description: "Creamy white sauce with herbs and parmesan.",
    emoji: "🍝",
  },
  {
    id: 6,
    name: "Spicy Pasta",
    category: "Pasta",
    price: 249,
    description: "Rich tomato sauce with a spicy kick.",
    emoji: "🍝",
  },
];

function BrandLogo() {
  return (
    <a href="#home" className="logo">
      <span>GOLDEN PLATE</span>
    </a>
  );
}

function App() {
  const [category, setCategory] = useState("All");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter((food) => food.category === category);

  function handleBooking(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const name = form.elements.namedItem("customerName").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const date = form.elements.namedItem("date").value;
    const guests = form.elements.namedItem("guests").value;

    const namePattern = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

    const today = new Date();
    const localToday = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (!namePattern.test(name)) {
      setSubmitted(false);
      setFormError("Please enter a valid name using letters only.");
      return;
    }

    if (!emailPattern.test(email)) {
      setSubmitted(false);
      setFormError("Please enter a valid email, for example name@gmail.com.");
      return;
    }

    if (!date || date < localToday) {
      setSubmitted(false);
      setFormError("Please select today or a future date.");
      return;
    }

    if (!guests) {
      setSubmitted(false);
      setFormError("Please select the number of guests.");
      return;
    }

    setFormError("");
    setSubmitted(true);
    form.reset();
  }

  return (
    <div className="website">
      {/* NAVIGATION */}
      <nav className="navbar">
        <BrandLogo />

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#booking">Reservation</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-button" href="#booking">
          Book a Table
        </a>
      </nav>

      {/* HOME - RED */}
      <header className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO GOLDEN PLATE</p>

          <h1>
            Good Food.
            <br />
            <span>Great Moments.</span>
          </h1>

          <p className="hero-description">
            Experience delicious flavours, beautiful food and unforgettable
            moments.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-button">
              Explore Menu ↗
            </a>

            <a href="#about" className="secondary-button">
              Discover Us
            </a>
          </div>

          <div className="hero-note">FRESH INGREDIENTS · MADE WITH PASSION</div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="model-label">OUR SIGNATURE BURGER</div>

          <img
            src="/images/signature-burger.png"
            alt="Golden Plate Signature Burger"
            className="hero-burger-image"
          />

          <div className="model-caption">OUR SIGNATURE SPECIAL</div>
        </div>
      </header>

      {/* HIGHLIGHTS - ORANGE */}
      <section className="highlights">
        <div>
          <strong>100%</strong>
          <span>Fresh Ingredients</span>
        </div>

        <div>
          <strong>20+</strong>
          <span>Delicious Choices</span>
        </div>

        <div>
          <strong>Made</strong>
          <span>With Passion</span>
        </div>
      </section>

      {/* MENU - BLUE */}
      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">TASTE THE DIFFERENCE</p>

          <h2>
            Our <span>Special Menu</span>
          </h2>

          <p>Handpicked favourites prepared fresh for you.</p>
        </div>

        <div className="filters">
          {["All", "Burgers", "Pizza", "Pasta"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredFoods.map((food) => (
            <article className="food-card" key={food.id}>
              <div className="food-emoji">{food.emoji}</div>

              <div className="food-info">
                <span className="food-category">{food.category}</span>

                <h3>{food.name}</h3>

                <p>{food.description}</p>

                <div className="food-bottom">
                  <strong>₹{food.price}</strong>
                  <a href="#booking">↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT - PURPLE */}
      <section className="about-section section" id="about">
        <div className="about-visual">
          <div className="about-emoji">🍽️</div>

          <div className="about-stamp">
            GOOD FOOD
            <br />
            GOOD MOOD
          </div>
        </div>

        <div className="about-content">
          <p className="eyebrow">OUR STORY</p>

          <h2>
            More Than Just <span>A Meal.</span>
          </h2>

          <p>
            At Golden Plate, we believe every meal should be memorable. We bring
            together fresh ingredients, creative flavours and a welcoming
            atmosphere to make every visit special.
          </p>

          <a href="#booking" className="primary-button">
            Visit Us ↗
          </a>
        </div>
      </section>

      {/* RESERVATION - YELLOW */}
      <section className="booking-section section" id="booking">
        <div className="section-heading">
          <p className="eyebrow">YOUR TABLE IS WAITING</p>

          <h2>
            Make a <span>Reservation</span>
          </h2>

          <p>Plan your next great dining experience.</p>
        </div>

        <form className="booking-form" onSubmit={handleBooking} noValidate>
          <label htmlFor="customerName">Your Name</label>

          <input
            id="customerName"
            name="customerName"
            type="text"
            placeholder="Enter your name"
            maxLength="50"
            onChange={() => {
              setSubmitted(false);
              setFormError("");
            }}
            required
          />

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            onChange={() => {
              setSubmitted(false);
              setFormError("");
            }}
            required
          />

          <div className="form-row">
            <div>
              <label htmlFor="date">Date</label>

              <input
                id="date"
                name="date"
                type="date"
                min={(() => {
                  const today = new Date();

                  return [
                    today.getFullYear(),
                    String(today.getMonth() + 1).padStart(2, "0"),
                    String(today.getDate()).padStart(2, "0"),
                  ].join("-");
                })()}
                onChange={() => {
                  setSubmitted(false);
                  setFormError("");
                }}
                required
              />
            </div>

            <div>
              <label htmlFor="guests">Guests</label>

              <select
                id="guests"
                name="guests"
                defaultValue="2"
                onChange={() => {
                  setSubmitted(false);
                  setFormError("");
                }}
                required
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>
          </div>

          {formError && <p className="error-message">{formError}</p>}

          <button type="submit" className="primary-button submit-button">
            Reserve My Table ↗
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your demo reservation form was submitted.
            </p>
          )}
        </form>

        <p className="form-note">
          Demo website: reservations are not stored or sent to a restaurant.
        </p>
      </section>

      {/* CONTACT - TEAL */}
      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo />

            <p>Good food. Great moments. Always.</p>
            <p>Fresh flavours, made with passion.</p>
          </div>

          <div>
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">Our Story</a>
            <a href="#booking">Reservations</a>
          </div>

          <div>
            <h3>Opening Hours</h3>
            <p>Monday – Friday: 10 AM – 10 PM</p>
            <p>Saturday – Sunday: 11 AM – 11 PM</p>
            <p>Hours shown for demonstration</p>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>Bengaluru, Karnataka, India</p>
            <p>Email: hello@goldenplate.demo</p>
            <p>Phone: Demo contact</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Golden Plate. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
