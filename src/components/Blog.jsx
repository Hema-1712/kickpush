import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import aimage2 from '../assets/images/i.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const blogPosts = [
    {
      title: "Top 5 Skateboarding Tricks for Beginners",
      date: "August 20, 2025",
      author: "Admin",
      excerpt:
        "Starting out on your skateboard? Here are 5 easy tricks every beginner should master before hitting the skatepark...",
      link: "#",
    },
    {
      title: "Why Rollerblading is Making a Big Comeback",
      date: "August 15, 2025",
      author: "Skate Team",
      excerpt:
        "Rollerblading is back! Discover why this classic sport is gaining popularity again and how you can get started...",
      link: "#",
    },
    {
      title: "Choosing the Right Skateboard for Your Style",
      date: "August 10, 2025",
      author: "Pro Rider",
      excerpt:
        "Not sure which skateboard fits your riding style? We break down the different types and what works best for you...",
      link: "#",
    },
    {
      title: "Essential Safety Gear for Skaters",
      date: "August 5, 2025",
      author: "Safety First",
      excerpt:
        "Helmets, pads, and guards—learn why safety gear is crucial and how to pick the right protection for skating...",
      link: "#",
    },
    {
      title: "Skatepark Etiquette: Do’s and Don’ts",
      date: "July 28, 2025",
      author: "Community Manager",
      excerpt:
        "Respect the space, respect others. Here’s a quick guide on skatepark manners every rider should follow...",
      link: "#",
    },
    {
      title: "How to Maintain Your Rollerblades",
      date: "July 20, 2025",
      author: "Gear Expert",
      excerpt:
        "Keep your rollerblades rolling smoothly! Learn maintenance tips that will extend the life of your skates...",
      link: "#",
    },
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
      <div className="text-center mb-5">
        <h1 className="fw-bold">International Skating Day 🌍🛹</h1>
        <p className="text-dark">
          A global celebration of skateboarding & rollerblading culture!
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-4">
                          <img src={aimage2} className='img-fluid' alt="skatingimage" style={{borderRadius:'12px'}}/>
          
        </div>
        <div className="col-md-8">
          <div className="card shadow-sm border-0 p-4">
            <h3 className="fw-bold mb-3">Celebrating the Freedom of Wheels</h3>
            <p>
              International Skating Day is dedicated to the joy of skating—
              whether it’s on skateboards, rollerblades, or inline skates.
              It’s a day that unites communities, encourages outdoor fun,
              and highlights skating culture across all ages.
            </p>
            <p>
              At <strong>KICKPUSH</strong>, we believe skating is more 
              than just a sport—it’s a lifestyle of freedom, creativity, and 
              community. On this day, we encourage everyone to grab their 
              boards or blades, hit the parks, and celebrate the ride.  
            </p>
            <p>
              Events include skatepark competitions, group rides, workshops for 
              beginners, and showcases of the latest skate gear. It’s the perfect 
              time to learn something new, meet fellow skaters, and share your passion.
            </p>
            <div className="alert alert-dark mt-3 text-center">
              👉 Whether you’re a beginner or a pro, 
              <strong> International Skating Day </strong> is all about 
              enjoying the ride and inspiring the next generation of riders.
            </div>
          </div>
        </div>
      </div>
    </div>
 

  

    <div className="container py-5">
      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Blog</h1>
        <p className="text-dark">
          Stay updated with the latest tips, news, and stories from the world of skateboarding & rollerblading.
        </p>
      </div>

      {/* Blog Posts */}
      <div className="row g-4">
        {blogPosts.map((post, idx) => (
          <div className="col-md-4" key={idx}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">{post.title}</h5>
                <small className="text-dark">
                  {post.date} | By {post.author}
                </small>
                <p className="mt-3 text-muted">{post.excerpt}</p>
                <a href={post.link} className="btn btn-dark btn-sm">
                  Read More →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  



                   <section className="py-5">
                          <div className="container">
                            <h3 className="fw-bold text-center mb-4">FAQs</h3>
                            <div className="row justify-content-center">
                              <div className="col-lg-10">
                                <div className="accordion" id="faqAccordion">
                                  <div className="accordion-item">
                                    <h2 className="accordion-header" id="q1">
                                      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#a1" aria-expanded="true" aria-controls="a1">
                                        Do you offer beginner lessons?
                                      </button>
                                    </h2>
                                    <div id="a1" className="accordion-collapse collapse show" aria-labelledby="q1" data-bs-parent="#faqAccordion">
                                      <div className="accordion-body">
                                        Yes—free clinics every Saturday. Gear rentals available on request.
                                      </div>
                                    </div>
                                  </div>
                  
                                  <div className="accordion-item">
                                    <h2 className="accordion-header" id="q2">
                                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a2" aria-expanded="false" aria-controls="a2">
                                        Can you build custom setups?
                                      </button>
                                    </h2>
                                    <div id="a2" className="accordion-collapse collapse" aria-labelledby="q2" data-bs-parent="#faqAccordion">
                                      <div className="accordion-body">
                                        Absolutely. Choose your deck/blades, trucks/frames, wheels, and bearings—we assemble and tune.
                                      </div>
                                    </div>
                                  </div>
                  
                                  <div className="accordion-item">
                                    <h2 className="accordion-header" id="q3">
                                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a3" aria-expanded="false" aria-controls="a3">
                                        Do you service and repair?
                                      </button>
                                    </h2>
                                    <div id="a3" className="accordion-collapse collapse" aria-labelledby="q3" data-bs-parent="#faqAccordion">
                                      <div className="accordion-body">
                                        Yes—bearing swaps, wheel rotation, deck grip, frame alignment, and safety checks.
                                      </div>
                                    </div>
                                  </div>
                  
                                </div>
                              </div>
                            </div>
                          </div>
                        </section>
                  
                   <section className="py-5 bg-white">
        <div className="container">
          <div className="row text-center g-4">
            {[{
              value: "10k+",
              label: "Happy Riders",
            }, {
              value: "1.5k+",
              label: "Custom Setups",
            }, {
              value: "250+",
              label: "Workshops Hosted",
            }, {
              value: "4.9/5",
              label: "Average Rating",
            }].map((s, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div className="p-4 border rounded-4 h-100 shadow-sm">
                  <div className="display-6 fw-bold">{s.value}</div>
                  <div className="text-dark">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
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
  export default Blog;