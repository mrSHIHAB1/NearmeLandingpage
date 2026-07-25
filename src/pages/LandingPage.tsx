import { useState } from "react";
import "../styles/LandingPage.css";
import logo from "../assets/nearme2.png";
import screen1 from "../assets/screen1.png";
import screen2 from "../assets/screen2.png";
import screen3 from "../assets/screen3.png";
import appleDownload from "../assets/appledownload.png";
import googlePlayDownload from "../assets/googleplaydownload.png";
import apple from "../assets/ASL.png";
import google from "../assets/GPL.png";
import mobileScreen from "../assets/mobilescreen.png";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 0) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  
  return (
    <div className="landing-container" onScroll={handleScroll}>
      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo-section">
          <div className="logo-wrapper">
            <img src={logo} alt="NearMe Logo" className="logo" />
            {/* <span className="logo-text">Near Me</span> */}
          </div>
        </div>
        <nav className="nav-menu">
          <a href="#about">About</a>
          <a href="#how">How it works</a>
          <a href="#coverage">Coverage</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="header-actions">
          <button className="get-app-btn">Get App</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="live-badge">🔴 Live in 40+ cities</span>
          <h1 className="hero-title">
            Find local experts <span className="highlight">you can trust</span>
          </h1>
          <p className="hero-description">
            Near Me connects you with trusted businesses nearby — search, compare, book services at local near-me-find-app
          </p>

          {/* Download Buttons */}
          <div className="download-buttons">
            <img src={appleDownload} alt="Apple App Store" className="store-button" />
            <img src={googlePlayDownload} alt="Google Play Store" className="store-button" />
          </div>
        </div>

        {/* Screenshots Section */}
        <div className="screenshots-container">
          <div className="screenshot-card">
            <img src={screen1} alt="Screen 1" />
          </div>
          <div className="screenshot-card center-card">
            <img src={screen2} alt="Screen 2" />
          </div>
          <div className="screenshot-card">
            <img src={screen3} alt="Screen 3" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-content">
          <div className="about-left">
            <span className="section-badge">About Near Me</span>
            <h2 className="section-title">A neighborhood marketplace, reinvented.</h2>
          </div>
          
          <div className="about-right">
            <p className="about-description">
              We built Near Me because finding a reliable plumber, tutor, salon or mechanic shouldn't mean scrolling through endless directories. Open the app, see what's around you on a live map, and connect instantly.
            </p>
            <p className="about-subtext">
              Every provider is verified. Every review is real. Every conversation is one tap away.
            </p>

            <div className="features-grid">
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span className="feature-text">Verified providers</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span className="feature-text">Real-time chat</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span className="feature-text">Map-first search</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span className="feature-text">Transparent pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="how-works-section">
        <span className="section-badge">How it works</span>
        <h2 className="section-title">Three taps to your next service.</h2>

        <div className="how-works-main">
          <div className="how-card large">
            <div className="card-number">01</div>
            <h3>Share your location</h3>
            <p>Allow location access and instantly see verified service providers around you on a live map, arranged by distance.</p>
          </div>
          <div className="how-card large">
            <div className="card-number">02</div>
            <h3>Browse & chat</h3>
            <p>Filter by category, distance, rating or price. Open profiles, view the gallery, chat with the provider in real-time.</p>
          </div>
          <div className="how-card large">
            <div className="card-number">03</div>
            <h3>Book & review</h3>
            <p>Save favorites, send requests, compare, & then book a time to meet. Leave a rating & share your feedback afterwards.</p>
          </div>
        </div>

        <div className="how-works-features">
          <div className="how-card small">
            <h4>GPS detection</h4>
            <p>Pinpoint accuracy</p>
          </div>
          <div className="how-card small">
            <h4>Real-time chat</h4>
            <p>Instant messaging</p>
          </div>
          <div className="how-card small">
            <h4>Smart filters</h4>
            <p>Distance, rating, price</p>
          </div>
          <div className="how-card small">
            <h4>Verified profiles</h4>
            <p>business verification</p>
          </div>
        </div>
      </section>

      {/* Live Coverage Section */}
      <section id="coverage" className="coverage-section">
        <div className="coverage-content">
          <span className="section-badge">Live coverage</span>
          <h2 className="section-title">A live map of your neighborhood.</h2>
          <p className="coverage-description">
            Near Me uses Google Maps under the hood with real-time provider pins, route navigation and distance calculation — so you always know exactly how far help is.
          </p>

          <div className="coverage-features">
            <div className="coverage-feature">
              <span className="coverage-dot"></span>
              <div>
                <h4>Nearby pins</h4>
                <p>See every active provider on one map.</p>
              </div>
            </div>
            <div className="coverage-feature">
              <span className="coverage-dot"></span>
              <div>
                <h4>Turn-by-turn directions</h4>
                <p>Tap a pin, get around in seconds.</p>
              </div>
            </div>
            <div className="coverage-feature">
              <span className="coverage-dot"></span>
              <div>
                <h4>Service area filters</h4>
                <p>Find who actually covers your address.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="coverage-image">
          <img src={mobileScreen} alt="Live map feature" className="mobile-screenshot" />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <span className="section-badge">Choose Your Plan</span>
        <h2 className="section-title">Select a plan best fits your business needs.</h2>
        <p className="pricing-description">
          Customers always browse free. Providers choose the plan that fits their business.
        </p>

        <div className="pricing-grid">
          {/* Free Plan */}
          <div className="pricing-card free-plan">
            <div className="plan-header free-header">
              <h3>Free plan</h3>
            </div>
            <div className="plan-price">
              <span className="price">£0</span>
              <span className="period">/months</span>
            </div>
            <div className="plan-features">
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Basic profile</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Maximum 3 photos</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Appears below paid listings</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>No badge</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Limited to 1 service category</span>
              </div>
            </div>
            <button className="select-plan-btn free-btn">Select Plan</button>
          </div>

          {/* Basic Plan */}
          <div className="pricing-card basic-plan">
            <div className="plan-header basic-header">
              <h3>Basic plan</h3>
            </div>
            <div className="plan-price">
              <span className="price">£9.99</span>
              <span className="period">/month</span>
            </div>
            <div className="plan-features">
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Listed above free listing</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>10 Photos</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>"Active Provider" badge</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Basic analytics</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Up to 3 Categories</span>
              </div>
            </div>
            <button className="select-plan-btn basic-btn">Select Plan</button>
          </div>

          {/* Pro Plan */}
          <div className="pricing-card pro-plan">
            <div className="plan-header pro-header">
              <h3>Pro plan</h3>
            </div>
            <div className="plan-price">
              <span className="price">£19.99</span>
              <span className="period">/month</span>
            </div>
            <div className="plan-features">
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Priority search ranking</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Unlimited Photos</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>"Verified Pro" badge</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Detailed analytics</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Can respond to reviews</span>
              </div>
            </div>
            <button className="select-plan-btn pro-btn">Select Plan</button>
          </div>

          {/* Elite Plan */}
          <div className="pricing-card elite-plan">
            <div className="plan-header elite-header">
              <h3>Elite plan</h3>
            </div>
            <div className="plan-price">
              <span className="price">£49.99</span>
              <span className="period">/month</span>
            </div>
            <div className="plan-features">
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Top 3 position in search</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Home page featured rotation</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Highlighted gold border profile</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>"Elite" badge</span>
              </div>
            </div>
            <button className="select-plan-btn elite-btn">Select Plan</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2>Get Near Me. Get going.</h2>
          <p>Available on iOS and Android. Free browser for customers.</p>
          <div className="cta-buttons">
            <img src={apple} alt="Download on the App Store" className="store-button" />
            <img src={google} alt="Get it on Google Play" className="store-button" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={logo} alt="NearMe Logo" className="footer-logo-img" />
            {/* <span>Near Me</span> */}
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#coverage">Coverage</a>
          </div>
          <div className="footer-copyright">
            © 2025 Near Me. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
