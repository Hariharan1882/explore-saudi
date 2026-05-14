import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

     
      <div className="footer-top">
        <h3>Download Visit Saudi App</h3>
        <div className="app-buttons">
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
          <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" />
        </div>

        <div className="subscribe">
          <input type="text" placeholder="Your email address" />
          <button>Join</button>
        </div>
      </div>

      
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">Saudi</h2>
          <p>Welcome to Arabia</p>
        </div>

        <div className="footer-section">
          <h4>Discover Saudi</h4>
          <p>Destinations</p>
          <p>Things To Do</p>
          <p>Plan Your Trip</p>
          <p>Saudi Calendar</p>
          <p>Saudi Map</p>
        </div>

        <div className="footer-section">
          <h4>Saudi Partner</h4>
          <p>Content Hub</p>
          <p>Partner Tools</p>
          <p>Tourism Exchange</p>
        </div>

        <div className="footer-section">
          <h4>Related Links</h4>
          <p>About Visit Saudi</p>
          <p>FAQs</p>
          <p>Privacy Policy</p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>WhatsApp</p>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Contact Us</p>
        </div>

      </div>

     
      <div className="footer-bottom">
        © 2026 Explore Saudi | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;