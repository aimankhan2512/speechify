import React from "react";

const Footer = () => {
  return (
    <div className="container">
      <footer className="py-3 my-4">

        <ul className="nav justify-content-center border-bottom border-dark pb-3 mb-3">
          <li className="nav-item"><a href="#" className="nav-link px-2">Home</a></li>
          <li className="nav-item"><a href="#" className="nav-link px-2">Contact</a></li>
          <li className="nav-item"><a href="#" className="nav-link px-2">About</a></li>
          <li className="nav-item"><a href="#" className="nav-link px-2">FAQs</a></li>
          <li className="nav-item"><a href="#" className="nav-link px-2">Dashboard</a></li>
        </ul>

        <p className="icon text-center">
          <a href="#"><i className="bi bi-instagram"></i></a>
          <a href="#"><i className="bi bi-envelope-fill"></i></a>
        </p>

      </footer>
    </div>
  );
};

export default Footer;