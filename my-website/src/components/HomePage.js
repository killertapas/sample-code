import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock data for sliding images - replace with your actual images
  const slides = [
    {
      id: 1,
      image: 'https://via.placeholder.com/800x400/4A90E2/FFFFFF?text=Slide+1',
      title: 'Welcome to Our Website',
      description: 'Discover amazing features and services'
    },
    {
      id: 2,
      image: 'https://via.placeholder.com/800x400/50E3C2/FFFFFF?text=Slide+2',
      title: 'Quality Services',
      description: 'We provide the best solutions for your needs'
    },
    {
      id: 3,
      image: 'https://via.placeholder.com/800x400/B8E986/FFFFFF?text=Slide+3',
      title: 'Join Us Today',
      description: 'Start your journey with us now'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="homepage">
      {/* Navigation Header */}
      <header className="header">
        <nav className="navbar">
          <div className="nav-brand">
            <h2>YourLogo</h2>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="nav-buttons">
            {/* UPDATED LOGIN BUTTON - Add the onClick handler here */}
            <button 
              className="btn-login"
              onClick={() => handleNavigation('/login')}  // This is the important line
            >
              Login
            </button>
            <button 
              className="btn-signup"
              onClick={() => handleNavigation('/signup')}
            >
              Sign Up
            </button>
          </div>
        </nav>
      </header>

      {/* Rest of your HomePage content remains the same */}
      <section className="hero-section" id="home">
        <div className="slider-container">
          <div className="slider-wrapper">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
                style={{
                  backgroundImage: `url(${slide.image})`
                }}
              >
                <div className="slide-content">
                  <h1>{slide.title}</h1>
                  <p>{slide.description}</p>
                  <button 
                    className="cta-button"
                    onClick={() => handleNavigation('/get-started')}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="slider-btn prev" onClick={prevSlide}>
            &#10094;
          </button>
          <button className="slider-btn next" onClick={nextSlide}>
            &#10095;
          </button>

          <div className="slider-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="white-rectangle-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content">
              <h2>Your Main Heading Here</h2>
              <p>
                This is your white rectangle space where you can add 
                important content, features, or information about your website.
                You mentioned you'll add sliding images here later.
              </p>
              <div className="action-buttons">
                <button 
                  className="btn-primary"
                  onClick={() => handleNavigation('/features')}
                >
                  Explore Features
                </button>
                <button 
                  className="btn-secondary"
                  onClick={() => handleNavigation('/learn-more')}
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="image-placeholder">
              <div className="placeholder-content">
                <p>Image/Content Placeholder</p>
                <small>Sliding images will go here</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2>Our Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Feature One</h3>
              <p>Description of your first feature</p>
            </div>
            <div className="feature-card">
              <h3>Feature Two</h3>
              <p>Description of your second feature</p>
            </div>
            <div className="feature-card">
              <h3>Feature Three</h3>
              <p>Description of your third feature</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Your Website. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;