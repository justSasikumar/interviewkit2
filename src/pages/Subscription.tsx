import React, { useState, useEffect } from 'react';
import './Subscription.css';

const Subscription: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'pinnacle'>('pinnacle');

  useEffect(() => {
    // Prevent body scroll when modal is open
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  const goToSubscription = () => {
    setShowLanding(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setShowLanding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startFree = () => {
    alert('Welcome to Pinnacle Free!\nYou now have access to basic features. Start learning today!');
  };

  const openModal = (plan: 'pro' | 'pinnacle') => {
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const proceedToPayment = () => {
    // Replace with your Razorpay / PayU / Stripe payment link
    window.location.href = 'https://razorpay.com';
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isPro = selectedPlan === 'pro';
  const price = isPro ? '799' : '2,499';
  const description = isPro 
    ? 'Pinnacle Pro Plan — Complete DSA & AI interview preparation.'
    : 'Pinnacle Ultimate Plan — Full placement readiness toolkit.';

  return (
    <div>
      {/* LANDING */}
      <div id="landing" style={{ display: showLanding ? 'block' : 'none' }}>
        <div className="grid-bg"></div>
        <nav>
          <div className="logo">
            <div className="logo-dot"></div>
            Pinnacle
          </div>
          <div className="nav-links">
            <a href="#">Features</a>
            <a href="#">Problems</a>
            <a href="#">Roadmap</a>
            <a href="#">Community</a>
          </div>
          <div className="nav-btns">
            <button className="btn btn-outline" onClick={startFree}>
              Start Free
            </button>
            <button className="btn btn-green" onClick={goToSubscription}>
              Subscribe →
            </button>
          </div>
        </nav>

        <div className="hero">
          <div className="hero-glow"></div>
          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            Interview Preparation Platform
          </div>
          <h1>
            Upgrade Your
            <br />
            <span className="accent">Interview Preparation</span>
          </h1>
          <p className="hero-sub">
            Unlock advanced tools, curated problems, and real interview simulations to become placement-ready faster.
          </p>
          <div className="hero-actions">
            <button className="btn btn-outline" onClick={startFree}>
              Start for Free
            </button>
            <button className="btn btn-green" onClick={goToSubscription}>
              Upgrade to Pro &nbsp;→
            </button>
          </div>
        </div>
      </div>

      {/* SUBSCRIPTION PAGE */}
      <div id="subscription" style={{ display: !showLanding ? 'block' : 'none' }}>
        <div className="grid-bg"></div>
        <nav className="sub-nav">
          <button className="back-btn" onClick={goBack}>
            ← Back
          </button>
          <div className="logo">
            <div className="logo-dot"></div>
            Pinnacle
          </div>
          <button
            className="btn btn-green"
            style={{ padding: '10px 20px', fontSize: '.85rem' }}
            onClick={() => openModal('pinnacle')}
          >
            Get Pinnacle →
          </button>
        </nav>

        <div className="sub-hero">
          <div className="container">
            <span className="section-eyebrow">Pinnacle Plans</span>
            <h2>
              Upgrade Your
              <br />
              <em>Interview Preparation</em>
            </h2>
            <p style={{ marginTop: '14px', color: 'var(--text2)', fontSize: '1.05rem', maxWidth: '480px' }}>
              Unlock advanced tools, curated problems, and real interview simulations to become placement-ready faster.
            </p>
          </div>
        </div>

        {/* PRICING */}
        <section className="pricing-section">
          <div className="container">
            <div className="pricing-header">
              <div className="section-title">Plans for Students</div>
              <p className="section-desc">Start free and upgrade anytime. No lock-ins, no hidden fees.</p>
            </div>
            <div className="pricing-grid">
              {/* FREE */}
              <div className="plan-card">
                <div className="plan-name">Free</div>
                <div className="plan-tagline">Best for beginners exploring DSA</div>
                <div className="plan-price">
                  <span className="price-currency" style={{ color: 'var(--muted)' }}>
                    ₹
                  </span>
                  <span className="price-amount free-price">0</span>
                  <span className="price-period">/month</span>
                </div>
                <div className="price-note">Always free. No credit card needed.</div>
                <hr className="plan-divider" />
                <ul className="plan-features">
                  <li>
                    <span className="feat-check">✓</span>
                    Basic interview questions
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Limited DSA problem list
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Basic explanations
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Topic-wise learning path
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    5 practice problems per day
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Community discussions
                  </li>
                </ul>
                <button className="plan-cta cta-free" onClick={startFree}>
                  Get Started Free
                </button>
              </div>

              {/* PRO */}
              <div className="plan-card featured">
                <div className="plan-badge badge-popular">
                  <div className="badge-dot"></div>
                  Most Popular
                </div>
                <div className="plan-name">Pro</div>
                <div className="plan-tagline">
                  For focused, placement-driven learners
                </div>
                <div className="plan-price">
                  <span className="price-currency">₹</span>
                  <span className="price-amount">799</span>
                  <span className="price-period">/Year</span>
                </div>
                <div className="price-note">Billed monthly. Cancel anytime.</div>
                <hr className="plan-divider" />
                <ul className="plan-features">
                  <li>
                    <span className="feat-check">✓</span>
                    Everything in Free
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Complete curated DSA sheet
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Company-wise questions
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Detailed solutions
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    AI interview assistant
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Mock interview simulator
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Coding practice environment
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Progress tracking dashboard
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Bookmarks &amp; notes
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Advanced filtering
                  </li>
                </ul>
                <button className="plan-cta cta-pro" onClick={() => openModal('pro')}>
                  Subscribe — ₹799/yr
                </button>
              </div>

              {/* PINNACLE */}
              <div className="plan-card pinnacle">
                <div className="plan-badge badge-pinnacle">
                  <div className="badge-dot"></div>
                  Pinnacle Plan
                </div>
                <div className="plan-name">Ultimate</div>
                <div className="plan-tagline">
                  Everything. No limits. Full placement readiness.
                </div>
                <div className="plan-price">
                  <span className="price-currency" style={{ color: 'var(--green)' }}>
                    ₹
                  </span>
                  <span className="price-amount pinnacle-price">2,499</span>
                  <span className="price-period">/Year</span>
                </div>
                <div className="price-note">All Pro features + exclusive placement tools.</div>
                <hr className="plan-divider" />
                <ul className="plan-features">
                  <li>
                    <span className="feat-check">✓</span>
                    Everything in Pro
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    System Design learning path
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Resume review AI
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Personalized study roadmap
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Coding contest practice
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Premium mock interviews
                  </li>
                  <li>
                    <span className="feat-check">✓</span>
                    Placement readiness score
                  </li>
                </ul>
                <button className="plan-cta cta-pinnacle" onClick={() => openModal('pinnacle')}>
                  Subscribe — ₹2,499/yr
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container">
            <p>
              © 2026 <strong>Pinnacle</strong>. Built to get you placed.
            </p>
          </div>
        </footer>
      </div>

      {/* PAYMENT MODAL */}
      <div 
        className={`overlay ${modalOpen ? 'open' : ''}`}
        onClick={handleOverlayClick}
      >
        <div className="modal">
          <button className="modal-x" onClick={closeModal}>
            ✕
          </button>
          <div className="modal-eyebrow">
            <div className="modal-eyebrow-dot"></div>
            Secure Checkout
          </div>
          <h3>
            Complete Your
            <br />
            Subscription
          </h3>
          <div className="modal-price-row">
            <span className="modal-price-sym">₹</span>
            <span className="modal-price-num">{price}</span>
            <span className="modal-price-per">/ month</span>
          </div>
          <p className="modal-desc">{description}</p>
          <hr className="modal-divider" />
          <ul className="modal-feats">
            <li>
              <span className="check">✓</span>
              Unlimited DSA practice &amp; curated sheets
            </li>
            <li>
              <span className="check">✓</span>
              AI interview simulator with real-time feedback
            </li>
            <li>
              <span className="check">✓</span>
              Company-specific question banks
            </li>
            <li>
              <span className="check">✓</span>
              Resume AI &amp; placement readiness tools
            </li>
            <li>
              <span className="check">✓</span>
              Full progress tracking &amp; streak dashboard
            </li>
          </ul>
          <button className="pay-btn" onClick={proceedToPayment}>
            🔒 &nbsp;Pay ₹{price} Securely
          </button>
          <div className="modal-secure">
            🔐 256-bit SSL &nbsp;·&nbsp; Cancel anytime &nbsp;·&nbsp; Instant activation
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
