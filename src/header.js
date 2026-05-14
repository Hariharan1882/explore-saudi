import { Link } from "react-router-dom";
import { useState } from "react";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(null);

  const toggleMenu = (menu) => {
    setOpen(open === menu ? null : menu);
  };

  return (
    <header className="header">

      
      <Link to="/" className="logo">
        Explore Saudi
      </Link>

      
      <nav className="nav">

    
        <div className="nav-item">
          <span onClick={() => toggleMenu("dest")}>
            Destinations ▼
          </span>

          {open === "dest" && (
            <div className="mega-menu">

              <div className="mega-left">
                <Link to="/destinations/"className="menu-link">Riyadh</Link>
                <Link to="/destinations/"className="menu-link">Jeddah</Link>
                <Link to="/destinations/"className="menu-link">AlUla</Link>
                <Link to="/destinations" className="menu-link">
                  View All
                </Link>
              </div>

              <div className="mega-right">
                <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="" />
              </div>

            </div>
          )}
        </div>

        
        <div className="nav-item">
          <span onClick={() => toggleMenu("exp")}>
            Experiences ▼
          </span>

          {open === "exp" && (
            <div className="mega-menu">

              <div className="mega-left">
                <Link to="/experiences/"className="menu-link">Desert Safari</Link>
                <Link to="/experiences/"className="menu-link">Beach Tour</Link>
                <Link to="/experiences" className="menu-link">
                  View All
                </Link>
              </div>

              <div className="mega-right">
                <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308" alt="" />
              </div>

            </div>
          )}
        </div>

       
        <div className="nav-item">
          <span onClick={() => toggleMenu("plan")}>
            Plan Trip ▼
          </span>

          {open === "plan" && (
            <div className="mega-menu">

              <div className="mega-left">
                <Link to="/plan/"className="menu-link">Hotels</Link>
                <Link to="/plan/"className="menu-link">Transport</Link>
                <Link to="/plan" className="menu-link">
                  View All
                </Link>
              </div>

              <div className="mega-right">
                <img src="https://www.arabnews.com/sites/default/files/styles/n_670_395/public/2021/01/21/2438636-2022431891.jpg?itok=Fb71C6jc" alt="" />
              </div>

            </div>
          )}
        </div>

      
        <div className="nav-item">
          <span onClick={() => toggleMenu("event")}>
            Events ▼
          </span>

          {open === "event" && (
            <div className="mega-menu">

              <div className="mega-left">
                <Link to="/events/"className="menu-link">Festivals</Link>
                <Link to="/events/"className="menu-link">Cultural Show</Link>
                <Link to="/events" className="menu-link">
                  View All
                </Link>
              </div>

              <div className="mega-right">
                <img src="https://zamzam-blog.s3.eu-west-1.amazonaws.com/wp-content/uploads/2022/07/Events-in-Saudi-Arabia.jpg" alt="" />
              </div>

            </div>
          )}
        </div>

      </nav>

      <Link to="/login">
        <button className="btn">Login</button>
      </Link>

    </header>
  );
}

export default Header;