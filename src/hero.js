import "./Hero.css";

function Hero() {
  return (
    <div className="hero">
      <img
        src="https://c.regencyholidays.com/blog/2022/10/121349_saudi%20arabia%20infographic.webp"
        alt="hero"
      />

      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Eid on the Beach</h1>
        <p>Discover luxury resorts and travel experiences</p>
        <button>Book Now</button>
      </div>
    </div>
  );
}

export default Hero;