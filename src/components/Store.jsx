import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p2.jpg';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.png';
import image5 from '../assets/images/p5.png';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.jpg';
import image8 from '../assets/images/p8.jpg';
import image9 from '../assets/images/p9.png';
import image10 from '../assets/images/p10.jpg';
import image11 from '../assets/images/p11.jpg';
import image12 from '../assets/images/p12.png';
import image13 from '../assets/images/p13.jpg';
import image14 from '../assets/images/p14.png';
import image15 from '../assets/images/p15.png';
import image16 from '../assets/images/p16.png';

function Store() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const products = [
    {
      id: 1,
      name: "cosco shoe with skate",
      price: "1120",
      desc: "High-quality maple wood deck with premium trucks.",
      img: image1,
    },
    {
      id: 2,
      name: "cosco helmet",
      price: "1150",
      desc: "Durable and lightweight rollerblades for speed & tricks.",
      img: image2,
    },
    {
      id: 3,
      name: "cosco inline skate wheels",
      price: "660",
      desc: "Complete set of helmet, knee pads, elbow pads, and gloves.",
      img: image3,
    },
    {
      id: 4,
      name: "cosco inline skate dash",
      price: "440",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image4,
    },
     {
      id: 5,
      name: "cosco inline composite wheels",
      price: "940",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image5,
    }, {
      id: 6,
      name: "cosco blue color skateboard",
      price: "1540",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image6,
    }, {
      id: 7,
      name: "cosco bluewheels inline skate shoe",
      price: "1540",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image7,
    }, {
      id: 8,
      name: "cosco red color skateboard",
      price: "1040",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image8,
    }, {
      id: 9,
      name: "cosco junior composite wheels",
      price: "1440",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image9,
    }, {
      id: 10,
      name: "cosco composite wheels",
      price: "1040",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image10,
    }, {
      id: 11,
      name: "cosco orange color helmet",
      price: "840",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image11,
    }, {
      id: 12,
      name: "cosco purple color senior wheels",
      price: "1440",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image12,
    }, {
      id: 13,
      name: "cosco junior composite wheels",
      price: "1440",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image13,
    }, {
      id: 14,
      name: "cosco composite wheels",
      price: "640",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image14,
    }, {
      id: 15,
      name: "cosco red color helmet",
      price: "940",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image15,
    }, {
      id: 16,
      name: "cosco blue senior composite wheels",
      price: "2440",
      desc: "Smooth and fast wheels designed for street and park skating.",
      img: image16,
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
            
      {/* Hero Banner */}
      <section className="store-hero text-light mt-5 text-center d-flex align-items-center" style={{background:"black", height:"300px"}}>
        <div className="container">
          <h1 className="fw-bold text-light">Welcome to Our Store</h1>
          <p className="lead text-light">Skateboards • Rollerblades • Gear • Accessories</p>
          <a href="#products" className="btn btn-light mt-3">Shop Now</a>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Shop by Category</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">🛹 Skateboards</div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">⛸ Rollerblades</div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">🛡 Safety Gear</div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">⚙️ Accessories</div>
            </div>
          </div>
        </div>
      </section>

    
  
    <section id="store" className="py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Our Store</h2>
        <p className="text-center text-dark mb-5">
          Explore our collection of skateboards, rollerblades, and essential gear.
        </p>
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={product.img}
                  className="img-fluid"
                  alt={product.name}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{product.name}</h5>
                  <p className="text-dark">{product.desc}</p>
                  <p className="fw-bold">{product.price}</p>
                  <button className="btn btn-dark w-100">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



      {/* Special Offers */}
      <section className="py-5 bg-light text-dark text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">🔥 Special Offer</h2>
          <p className="mb-4">Get 20% off on all rollerblades this week only!</p>
          <a href="#products" className="btn btn-light">Shop Deals</a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">What Our Customers Say</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">
                ⭐⭐⭐⭐⭐  
                <p>"Best skate shop ever! Love the quality."</p>
                <small>- Alex R.</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">
                ⭐⭐⭐⭐⭐  
                <p>"Fast shipping and amazing products."</p>
                <small>- Maria L.</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm rounded">
                ⭐⭐⭐⭐⭐  
                <p>"Their gear keeps me safe while riding."</p>
                <small>- John P.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Stay Updated</h2>
          <p className="text-dark">Join our mailing list to get exclusive discounts & updates.</p>
          <form className="d-flex justify-content-center">
            <input type="email" className="form-control w-50 me-2" placeholder="Enter your email"/>
            <button className="btn btn-dark">Subscribe</button>
          </form>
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
  export default Store;