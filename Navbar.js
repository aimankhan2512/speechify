import React from "react";

const Navbar = () => {

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand ms-3" href="#">SPEECHIFY</a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link active" href="#">Features</a></li>
            <li className="nav-item"><a className="nav-link active" href="#">How It Works</a></li>
            <li className="nav-item"><a className="nav-link active" href="#">Contact</a></li>
            <li className="nav-item"><a className="nav-link active" href="#">About</a></li>
            <li className="nav-item"><a className="nav-link active" href="#">Dashboard</a></li>

            <li className="nav-item">
              <button onClick={toggleTheme} style={{background:"none", border:"none"}}>
                🌙
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;