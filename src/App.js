import Header from "./header";
import Footer from "./footer";
import Home from "./Home";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";


function DestinationsPage() {
  return (
    <div className="page">
      <img
        src="https://www.livemint.com/lm-img/img/2025/03/16/1600x900/A_hearty_Saudi_meal_1742123745088_1742123754574.jpg"
        alt="destinations"
        className="page-img"
      />
      <h1>Explore Destinations </h1>
      <p>Travel across Riyadh, Jeddah, AlUla and more.</p>

      <div className="cards">
        <div className="card">
          <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweoGx_1ZuCFK-072NdJUmt2NSKX8F8j0pI3kNiZrpUfpFVnNnCuf-uYLEVF-PoEDkr8Umd_npCYDFio9kMIbqz9Vulu5IZN-h5rZOe9K7fqjA1irf7g4x2M03x7bJVsStXAGxYY6grXz_d0=w675-h390-n-k-no" />
          <div className="card-info">
            <h3>Riyadh</h3>
            <p>₹2500</p>
            <button>Book Now</button>
          </div>
        </div>

        <div className="card">
          <img src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTfTwz0qPPF72ZYsjEvOxCiL4OPMRPUn_QAEhAPaB9accPMWMM37a4T336eW4jHLT6j8Pcdh8v3h1Gi4KlHig_3Kew&s=19" />
          <div className="card-info">
            <h3>Jeddah</h3>
            <p>₹3000</p>
            <button>Book Now</button>
          </div>
        </div>

        <div className="card">
          <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweoRqlkLSY96it3VNtPSM_qW5Pp-H2uEELIRkTZ8ktWcFuSsFFZnX2mSG0HpBSpLCYom5F3PVhY7A-Ior0x4UfELjl4GiNtUxrkXpKfSREotKdDYleP4ZUB0H4nP6f0M-ewmmW8NAg=w675-h390-n-k-no" />
          <div className="card-info">
            <h3>AlUla</h3>
            <p>₹4000</p>
            <button>Book Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}


function ExperiencesPage() {
  return (
    <div className="page">
      <img
        src="https://www.gokite.travel/wp-content/uploads/2025/02/7.-Al-Khobar-%E2%80%93-A-Coastal-Delight.webp"
        alt="experience"
        className="page-img"
      />
      <h1>Experiences </h1>
      <p>Adventure, culture, shopping and more.</p>

      <div className="cards">
        <div className="card">
          <img src="https://media.tacdn.com/media/attractions-splice-spp-674x446/0b/92/99/94.jpg" />
          <div className="card-info">
            <h3>Desert Safari</h3>
            <p>₹2000</p>
            <button>Explore</button>
          </div>
        </div>

        <div className="card">
          <img src="https://scth.scene7.com/is/image/scth/ritz-carlton:crop-600x600?defaultImage=ritz-carlton" />
          <div className="card-info">
            <h3>Beach Tour</h3>
            <p>₹3500</p>
            <button>Explore</button>
          </div>
        </div>
      </div>
    </div>
  );
}


function PlanPage() {
  return (
    <div className="page">
      <img
        src="https://static.pbcdn.in/cdn/images/articles/travel/saudi-arabia-itinerary.jpg"
        alt="plan"
        className="page-img"
      />
      <h1>Plan Your Trip </h1>
      <p>Create your perfect travel plan with ease.</p>

      <div className="cards">
        <div className="card">
          <img src="https://media.privateupgrades.com/_data/default-hotel_image/11/57384/ritz-carlton-riyadh-2_500x500_auto.jpg" />
          <div className="card-info">
            <h3>Hotel Booking</h3>
            <p>Best Deals</p>
            <button>Plan Now</button>
          </div>
        </div>

        <div className="card">
          <img src="https://scth.scene7.com/is/image/scth/getting-around-by-car:crop-460x620?defaultImage=getting-around-by-car" />
          <div className="card-info">
            <h3>Transport</h3>
            <p>Easy Travel</p>
            <button>Plan Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}


function EventsPage() {
  return (
    <div className="page">
      <img
        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
        alt="events"
        className="page-img"
      />
      <h1>Events </h1>
      <p>Festivals, concerts and cultural shows.</p>

      <div className="cards">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063" />
          <div className="card-info">
            <h3>Music Festival</h3>
            <p>₹1500</p>
            <button>Join Now</button>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754" />
          <div className="card-info">
            <h3>Cultural Show</h3>
            <p>₹1200</p>
            <button>Join Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}


function LoginPage() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back </h2>
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Login</button>
      </div>
    </div>
  );
}


function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/experiences" element={<ExperiencesPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;