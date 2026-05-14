import { useNavigate } from "react-router-dom";
import "./Destinations.css";

function Destinations() {
  const navigate = useNavigate();

  return (
    <div className="destinations">
      <h2>Book Your Next Adventure</h2>

      <div className="cards">

        <div className="card" onClick={() => navigate("/details/boulevard")}>
          <img src="https://scth.scene7.com/is/image/scth/blvd-world-new-image:crop-600x600?defaultImage=blvd-world-new-image&wid=390&hei=390" />
          <div className="card-info">
            <h3>Boulevard World</h3>
            <p>₹2500</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                alert("alert!! Booking Confirmed! \n\nYour luxury experience at Boulevard World is being reserved.\nGet ready for an unforgettable adventure in Saudi! ✈️");
              }}
            >
              Book Now
            </button>
          </div>
        </div>

        <div className="card" onClick={() => navigate("/details/winter")}>
          <img src="https://scth.scene7.com/is/image/scth/dammam_ithra:crop-600x600?defaultImage=dammam_ithra&wid=390&hei=390" />
          <div className="card-info">
            <h3>Winter Season</h3>
            <p>₹1800</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                alert("alert!!  Booking Confirmed! \n\nEnjoy the magical Winter Season with cool vibes & entertainment! ⛄");
              }}
            >
              Book Now
            </button>
          </div>
        </div>

        <div className="card" onClick={() => navigate("/details/groves")}>
          <img src="https://scth.scene7.com/is/image/scth/incense-road-experience-alula:crop-600x600?defaultImage=incense-road-experience-alula&wid=390&hei=390" />
          <div className="card-info">
            <h3>The Groves</h3>
            <p>₹3000</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                alert("alert!!  Booking Confirmed! \n\nRelax and explore the beauty of The Groves with premium experiences! 🌴");
              }}
            >
              Book Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Destinations;