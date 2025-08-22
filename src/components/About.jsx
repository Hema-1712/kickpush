import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import aimage1 from '../assets/images/a1.jpg';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    return (
            <>
              {/* Navbar */}
              {/* Navbar */}
                    <nav className="navbar navbar-expand-lg px-3 justify-content-start" style={{ backgroundColor: 'navy' }} data-aos="slide-right">
                      <div className="container-fluid">
                        <Link className="navbar-brand text-white" to="/">KICKPUSH</Link>
                        <Link to="/">
                                                <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                                </Link>
                        <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                          <span className="navbar-toggler-icon"></span>
                        </button>
              
                        <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                          <ul className="navbar-nav">
                            <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                            <li className="nav-item mx-2"><Link to="/store" className="nav-link text-white">STORE</Link></li>
            
                             <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                            <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                            <li className="nav-item mx-2"><Link to="/invest" className="nav-link text-white">INVESTORS</Link></li>
                             <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
            
                            <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
              
                          </ul>
                            
                        </div>
                      
                      </div>
                       
                  </nav>
              <div className="container-fluid mt-5 mb-5">
                <img src={aimage1} className='img-fluid' alt="skatingimage" style={{borderRadius:'12px'}}/>
              </div>

           
    <div className="container py-5">
      {/* About Us Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About Us</h1>
        <p className="text-dark">
          At <strong>KICKPUSH</strong>, we live and breathe the thrill of wheels. 
          From the streets to the skate parks, we’re passionate about skateboarding 
          and rollerblading as more than just sports—they’re a lifestyle.  
        </p>
        <p className="text-dark">
          We offer high-quality skateboards, rollerblades, and accessories designed for 
          both beginners and professionals. Beyond products, we aim to build a culture 
          where riders inspire, support, and challenge each other.
        </p>
      </div>

      {/* Mission and Vision Section */}
      <div className="row g-4">
        {/* Mission */}
        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h3 className="fw-bold">Our Mission 🎯</h3>
              <p className="text-dark mt-3">
                Our mission is to <strong>empower riders of all levels</strong> with premium 
                gear, innovative designs, and a supportive community. We strive to make 
                skateboarding and rollerblading accessible, safe, and exciting for everyone 
                who wants to roll into adventure.
              </p>
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h3 className="fw-bold">Our Vision 👁</h3>
              <p className="text-dark mt-3">
                Our vision is to <strong>be the leading hub for skating culture</strong>, 
                where passion meets performance. We dream of a world where every rider—
                whether on a skateboard or rollerblades—has the confidence and tools 
                to push their limits, express themselves, and ride with freedom.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>


           
    <div className="about-page bg-light">
      {/* Hero */}
      
      {/* What Drives Us */}
      <section className="py-5 bg-white">
        <div className="container">
          <h3 className="fw-bold text-center mb-4">What Drives Us</h3>
          <div className="row g-4">
            {[{
              title: "Passion for the Ride",
              text: "We live and breathe skating—supporting street, park, vert, and fitness blading.",
            },{
              title: "Quality You Can Trust",
              text: "Curated decks, trucks, wheels, frames, bearings, and safety gear we stand behind.",
            },{
              title: "Community First",
              text: "Events, workshops, and local meetups that bring riders together.",
            },{
              title: "Innovation & Style",
              text: "Fresh releases and tech so your setup rides smooth and looks sharp.",
            }].map((f, i) => (
              <div className="col-12 col-sm-6 col-lg-3" key={i}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-2">{f.title}</h5>
                    <p className="mb-0 text-dark">{f.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-5">
        <div className="container">
          <h3 className="fw-bold text-center mb-4">Our Journey</h3>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <ul className="list-group list-group-flush shadow-sm rounded-4 overflow-hidden">
                <li className="list-group-item p-4">
                  <strong>2018:</strong> Opened the doors of our first store and hosted our debut street jam.
                </li>
                <li className="list-group-item p-4">
                  <strong>2020:</strong> Launched online custom‑builds with pro assembly.
                </li>
                <li className="list-group-item p-4">
                  <strong>2023:</strong> Started free beginner clinics every weekend.
                </li>
                <li className="list-group-item p-4">
                  <strong>2025:</strong> Expanded to include a mobile service booth for park days.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

     

     

     
   
     </div>
  

<footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
            <div className="footer-links">
              <h3>KICKPUSH</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/invest">Investors</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Career</a></li>
                <li><a href="#">Vision</a></li>
                <li><a href="#">Our Expert Panel</a></li>
  
              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>KICKPUSH &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  export default About;