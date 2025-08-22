import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Invest() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  
  const partners = [
    { name: "SkatePro", category: "Retail Partner" },
    { name: "UrbanX", category: "Event Sponsor" },
    { name: "Glide Gear", category: "Product Collaboration" },
    { name: "RollerWorld", category: "Community Partner" },
    { name: "BoardLife", category: "Retail Partner" },
    { name: "Street Vibes", category: "Event Sponsor" },
  ];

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

    <div className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Investors & Partners</h1>
        <p className="text-dark">
          Join us in shaping the future of skateboarding & rollerblading culture.
        </p>
      </div>

      {/* About Section */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4">
            <h3 className="fw-bold">About Our Growth</h3>
            <p>
              At <strong>KICKPUSH</strong>, we’re building more than a skate shop— 
              we’re creating a movement. With the rapid growth of skateboarding 
              and rollerblading culture worldwide, we’re committed to innovation, 
              sustainability, and community-building.
            </p>
            <p>
              We welcome investors and partners who share our vision of shaping 
              the future of skating. Together, we can empower riders, expand our 
              reach, and grow a global community of skaters.
            </p>
          </div>
        </div>
      </div>

      {/* Why Invest */}
      <div className="row text-center mb-5">
        <h3 className="fw-bold mb-4">Why Invest in Us?</h3>
        <div className="col-md-4">
          <div className="p-3 bg-light rounded shadow-sm h-100">
            <h5>📈 Market Growth</h5>
            <p className="text-dark">The skating industry is expanding globally at a fast pace.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-light rounded shadow-sm h-100">
            <h5>🌍 Global Reach</h5>
            <p className="text-dark">We aim to connect with riders and communities worldwide.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-light rounded shadow-sm h-100">
            <h5>♻️ Sustainability</h5>
            <p className="text-dark">We’re committed to eco-friendly practices and products.</p>
          </div>
        </div>
      </div>

      {/* Opportunities */}
      <div className="row justify-content-center">
        <div className="col">
          <div className="card shadow-sm border-0 p-4">
            <h3 className="fw-bold mb-3">Investor Opportunities</h3>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">💰 Equity Partnerships</li>
              <li className="list-group-item">🏬 Franchise Expansions</li>
              <li className="list-group-item">🎉 Event Sponsorships</li>
              <li className="list-group-item">🤝 Product Collaborations</li>
            </ul>
            <div className="text-center mt-4">
              <Link to="/contact" className="btn btn-dark px-4 py-2">Contact Investor Relations</Link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Partners</h1>
        <p className="text-dark">
          Together with our partners, we’re building the future of skateboarding & rollerblading culture worldwide.
        </p>
      </div>

      {/* Partner Grid */}
      <div className="row g-4">
        {partners.map((partner, idx) => (
          <div className="col-md-4" key={idx}>
            <div className="card shadow-sm h-100 border-0 text-center p-4">
              <h5 className="fw-bold">{partner.name}</h5>
              <p className="text-dark">{partner.category}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-5">
        <h4 className="fw-bold">Want to Partner With Us?</h4>
        <p className="text-dark">
          We’re always looking to collaborate with brands, communities, and organizations that share our passion.
        </p>
        <button className="btn btn-dark px-4 py-2">Become a Partner</button>
      </div>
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
  export default Invest;