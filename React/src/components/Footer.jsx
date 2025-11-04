import React from "react";

const Footer = () => {
  return (
    <>
      <div className="row m-0 text-white bg-dark py-5">
        <div className="col-sm-3 ps-5 ">
          <p className="fs-1">G.R.S</p>
          <ul className="list-unstyled">
            <li className="m-1 fs-6">ABOUT</li>
            <li className="m-1 fs-6">SOLUTIONS</li>
            <li className="m-1 fs-6">INSIGHTS</li>
            <li className="m-1 fs-6">CONTACT</li>
          </ul>
          <p className="social-media text-white fs-4">
            <i class="fa-brands fa-facebook mx-2"></i>
            <i class="fa-brands fa-google mx-2"></i>
            <i class="fa-brands fa-instagram mx-2"></i>
            <i class="fa-brands fa-whatsapp mx-2"></i>
            <i class="fa-brands fa-x-twitter mx-2"></i>
          </p>
          <p className="fs-5">
            <i class="fa-solid fa-location-dot fa-bounce"></i> BIET , Lucknow || 226020
          </p>
          <p className="fs-6">
            <i class="fa-solid fa-envelope"></i> info@govportal.com{" "}
          </p>
          <p className="fs-6">
            {" "}
            <i class="fa-solid fa-phone-volume fa-shake"></i> 123-456-7890
          </p>
        </div>
        <div className="col-sm-5 d-flex align-items-center justify-content-center">
          <div style={{ width: "100%", maxWidth: "600px" }}>
            <iframe
              title="Bansal Institute Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1905.6971701247096!2d80.92655370781097!3d26.942710231274802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957e00ca6992d%3A0x3e09558f651ae573!2sBANSAL%20INSTITUTE%20OF%20ENGINEERING%20AND%20TECHNOLOGY!5e1!3m2!1sen!2sin!4v1761978377141!5m2!1sen!2sin"
              width="600"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="col-sm-4 py-5">
          <p className="fs-3 mt-5">Stay Updated with the Latest</p>
          <label htmlFor="email" className="fs-4 mt-5">
            Email*
          </label>
          <input
            className="text-white bg-dark border-bottom border-0 d-block w-100 mt-5"
            type="email"
          />
          <input type="checkbox" className="mt-5" />
          <span className="ms-3">Yes, subscribe me to your newsletter.</span>
          <button
            type="button"
            class="btn btn-outline-light w-50 ms-4 rounded-5 px-5"
          >
            Submit
          </button>
        </div>
        <div className="col-sm-12 text-center py-3 back-color text-white">
          <p className="m-0">
            © Copyright 2025 GRS, Uttar Pradesh, India | Powered by
            Varun Sharma
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
