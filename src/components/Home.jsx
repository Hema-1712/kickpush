import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import aimage from '../assets/images/hero.jpg';
import image1 from '../assets/images/b1.webp';
import image2 from '../assets/images/b2.webp';
import image3 from '../assets/images/b3.webp';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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
<div className="container-fluid position-relative text-white text-center mt-5" 
               style={{ backgroundImage: `url(${aimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh',borderRadius:'12px' }} 
               data-aos="flip-right">
               <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
               <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
               <h1 className="display-3 fw-bold">Ride the Future 🛹</h1>
          <p className="lead">Skateboards • Rollerblades • Gear • Community</p>
          <Link to="/shop" className="btn btn-primary btn-lg mt-3">
            SHOP NOW
          </Link>
        
          
        </div>
             </div>


           
           
      {/* About Section */}
        <div className="container mt-5 text-center">
          <h2 className="fw-bold mb-3">About Us</h2>
          <p className="text-dark">
            At <strong>KICKPUSH</strong>, skating isn’t just a sport—it’s a lifestyle. 
            We bring together a global community of skateboarders and rollerbladers 
            through premium gear and shared passion.
          </p>
        </div>

      {/* Products/Services */}
      <section id="shop" className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Our Products</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm text-center p-3">
                <h5 className="fw-bold">Skateboards</h5>
                <p className="text-dark">High-performance boards built for tricks and street rides.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm text-center p-3">
                <h5 className="fw-bold">Rollerblades</h5>
                <p className="text-dark">Smooth and durable skates for all skill levels.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm text-center p-3">
                <h5 className="fw-bold">Accessories</h5>
                <p className="text-dark">Helmets, pads, and gear to keep you safe and stylish.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* Contact CTA */}
      <section id="contact" className="py-5 bg-light text-dark text-center">
        <div className="container">
          <h2 className="fw-bold">Let’s Connect</h2>
          <p className="mb-3">Have questions? Ready to roll with us? Get in touch today.</p>
        </div>
          <Link to="/contact" className="btn btn-primary btn-lg mt-3">
            CONTACT US
          </Link>
      </section>

      <div className="container bg-light">
                  <h5>MORE TO EXPLORE</h5>

        <div className="row justify-content-start">
          <div className="col-md-6">
                            <img src={image1} className='img-fluid' alt="skatingimage" style={{borderRadius:'12px'}}/>
            
          </div>
          <div className="col-md-6 mt-5">
                                        <img src={image2} className='img-fluid mb-5' alt="skatingimage" style={{borderRadius:'12px'}}/>
                            <img src={image3} className='img-fluid mb-5' alt="skatingimage" style={{borderRadius:'12px'}}/>

          </div>
        </div>
      </div>
{/* Skating Community Section */}
<section id="community" className="py-5 bg-light">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Our Skating Community</h2>
    <p className="text-dark mb-5">
      Skating is more than a sport—it’s a lifestyle.  
      At <strong>SkateRoll</strong>, we’ve built a global community of riders who share 
      the same passion for freedom, fun, and creativity.  
      From skateparks to city streets, we roll together. 🛹⛸️
    </p>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body">
            <h5 className="fw-bold">🌍 Global Riders</h5>
            <p className="text-dark">
              Connect with skaters and bladers from over 40 countries.
            </p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body">
            <h5 className="fw-bold">🏆 Events & Competitions</h5>
            <p className="text-dark">
              Join skating events, contests, and International Skating Day celebrations.
            </p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body">
            <h5 className="fw-bold">🤝 Friendships</h5>
            <p className="text-dark">
              Build lifelong bonds with people who share the love of skating.
            </p>
          </div>
        </div>
      </div>
    </div>

    <Link to="/contact" className="btn btn-dark mt-5 mb-5">Join the Community</Link>
  </div>
</section>

                    <section id="team" className="py-5 bg-white">
                          <div className="container">
                            <h3 className="fw-bold text-center mb-4">Meet the Crew</h3>
                            <div className="row g-4">
                              {[{
                                name: "Riya Patel",
                                title: "Store Lead & Skate Coach",
                                bio: "Helps beginners find balance and confidence—runs weekend basics clinics.",
                              },{
                                name: "Dev Malhotra",
                                title: "Custom Builds Specialist",
                                bio: "Obsessed with perfect trucks, frames, and wheel profiles for your style.",
                              },{
                                name: "Sana Iqbal",
                                title: "Community Manager",
                                bio: "Organizes meetups, demo days, and city‑cruise nights for all levels.",
                              }].map((m, i) => (
                                <div className="col-12 col-md-4" key={i}>
                                  <div className="card h-100 border-0 shadow-sm">
                                    <div className="card-body p-4">
                                      <h5 className="fw-semibold mb-1">{m.name}</h5>
                                      <div className=" text-dark mb-2">{m.title}</div>
                                      <p className="mb-0 small">{m.bio}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>
                  
                   <section className="py-5" id="reviews">
        <div className="container">
          <h3 className="fw-bold text-center mb-4">Rider Reviews</h3>
          <div className="row g-4">
            {[{
              name: "Aarav S.",
              role: "Beginner Skater",
              quote: "The Saturday clinic helped me learn to push and stop safely. Super friendly crew!",
            },{
              name: "Maya K.",
              role: "Street Blader",
              quote: "Love the bearings and frame selection. They tuned my setup perfectly for rails.",
            },{
              name: "Leo D.",
              role: "Park Rider",
              quote: "Great advice on deck width and wheels—my new board feels dialed.",
            }].map((t, i) => (
              <div className="col-12 col-md-4" key={i}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <p className="mb-3">“{t.quote}”</p>
                    <div className="fw-semibold">{t.name}</div>
                    <div className="small text-secondary">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
               <section className="py-5 bg-light text-dark">
        <div className="container text-center">
          <h3 className="fw-bold mb-2">Ready to Roll?</h3>
          <p className="mb-4">Drop by the store or book a custom build slot online. Your perfect setup awaits.</p>
          <a href="#" className="btn btn-info btn-lg fw-semibold">Book a Build</a>
        </div>
      </section>
    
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
  export default Home;