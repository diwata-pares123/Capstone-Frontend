import { useEffect, useRef } from 'react'
import { Bed, Bone, Car, Dog, Gamepad2, Hospital, Pill, Phone, ShowerHead, Snowflake, User, Video } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'

const PawtectPage = ({ onSwitchToServices, isAuthenticated, onBookService }) => {
  const revealRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    revealRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .pawtect-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawtect-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawtect-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawtect-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawtect-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }


        .pawtect-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawtect-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawtect-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawtect-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .section {
          margin-bottom: 3.5rem;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section.reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section__title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.5rem;
          border-left: 4px solid var(--gold);
          padding-left: 1rem;
        }

        .section__text {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 1.5rem;
        }

        /* ========== FEATURES GRID ========== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border-left: 4px solid var(--gold);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .feature-card__icon {
          width: 40px;
          height: 40px;
          background: rgba(201,169,110,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }

        .feature-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .feature-card__desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ========== PRICING ========== */
        .pricing-table {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          font-size: 1rem;
        }

        .pricing-table th {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 1.5rem;
          text-align: left;
          font-weight: 700;
        }

        .pricing-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .pricing-table tr:last-child td {
          border-bottom: none;
        }

        .pricing-table tr:nth-child(even) {
          background: rgba(201,169,110,0.05);
        }

        /* ========== CTA ========== */
        .pawtect-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawtect-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawtect-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .btn-primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: var(--white);
          color: var(--teal);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: transparent;
          color: var(--white);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary:disabled {
          background: var(--gold);
        }

        .btn-primary:disabled:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .pawtect-hero {
            /* top room for the floating Back button (it covered the title at 3rem) */
            padding: 4.75rem 1.5rem 3rem;
          }

          .pawtect-hero__title {
            font-size: 2.2rem;
          }

          .pawtect-content {
            padding: 2.5rem 1.5rem;
          }

          .section__title {
            font-size: 1.5rem;
          }

          .pricing-table th,
          .pricing-table td {
            padding: 0.75rem;
            font-size: 0.85rem;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="pawtect-page">
        {/* HERO */}
        <section className="pawtect-hero">
          <div className="pawtect-hero__blob pawtect-hero__blob--1" />
          <div className="pawtect-hero__blob pawtect-hero__blob--2" />
          <BackButton onClick={onSwitchToServices} />
          <div className="pawtect-hero__content">
            <h1 className="pawtect-hero__title">Pawtect</h1>
            <p className="pawtect-hero__subtitle">Premium Pet Daycare</p>
          </div>
        </section>

        {/* CONTENT */}
        <main className="pawtect-content">
          {/* Overview */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">About Pawtect</h2>
            <p className="section__text">
              Pawtect is your pet's favorite daytime destination. Whether you're at work, running errands, or just need a safe place for
              your furry friend to socialize, our premium pet daycare facility provides the perfect solution. With supervised playgroups,
              engaging activities, and attentive staff, your pet will have a fun-filled day from drop-off to pick-up.
            </p>
            <p className="section__text">
              We understand how important it is to know your pet is in good hands. That's why we've designed Pawtect as a vibrant,
              secure space—with open play areas, rest zones, and constant supervision to ensure your pet's safety, happiness, and well-being.
            </p>
          </section>

          {/* Services */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Our Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Dog size={32} /></div>
                <h3 className="feature-card__title">Open Play Areas</h3>
                <p className="feature-card__desc">Spacious, safe zones where pets can run, climb, and play throughout the day</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Gamepad2 size={32} /></div>
                <h3 className="feature-card__title">Supervised Playtime</h3>
                <p className="feature-card__desc">Interactive play sessions with trained staff to keep your pet active and happy</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Video size={32} /></div>
                <h3 className="feature-card__title">24/7 Monitoring</h3>
                <p className="feature-card__desc">Live CCTV cameras and constant staff supervision for peace of mind</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Bone size={32} /></div>
                <h3 className="feature-card__title">Meal Services</h3>
                <p className="feature-card__desc">Proper nutrition with your pet's own food or our quality pet meals</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Pill size={32} /></div>
                <h3 className="feature-card__title">Medication Administration</h3>
                <p className="feature-card__desc">Professional staff trained to administer medications on schedule</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Car size={32} /></div>
                <h3 className="feature-card__title">Pick-up & Drop-off</h3>
                <p className="feature-card__desc">Convenient transportation service available upon request</p>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Premium Amenities</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Snowflake size={32} /></div>
                <h3 className="feature-card__title">Climate Control</h3>
                <p className="feature-card__desc">Temperature and humidity controlled environment year-round</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><User size={32} /></div>
                <h3 className="feature-card__title">Relaxation Area</h3>
                <p className="feature-card__desc">Quiet spaces for pets that need rest and a calm environment</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Dog size={32} /></div>
                <h3 className="feature-card__title">Group Play Area</h3>
                <p className="feature-card__desc">Spacious areas for socialization with other friendly pets</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><ShowerHead size={32} /></div>
                <h3 className="feature-card__title">Grooming Available</h3>
                <p className="feature-card__desc">Optional grooming services during extended stays</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Phone size={32} /></div>
                <h3 className="feature-card__title">Daily Updates</h3>
                <p className="feature-card__desc">Photos and updates sent to you throughout the day</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Hospital size={32} /></div>
                <h3 className="feature-card__title">Emergency Care</h3>
                <p className="feature-card__desc">Access to our in-house veterinary team for urgent care needs</p>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Pricing</h2>
            <div className="pricing-table">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Small Pets</th>
                    <th>Medium Pets</th>
                    <th>Large Pets</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Daycare (per day)</td>
                    <td>₱400</td>
                    <td>₱500</td>
                    <td>₱600</td>
                  </tr>
                  <tr>
                    <td>Half-Day Pass</td>
                    <td>₱300</td>
                    <td>₱400</td>
                    <td>₱500</td>
                  </tr>
                  <tr>
                    <td>5-Day Package</td>
                    <td>₱1,800</td>
                    <td>₱2,300</td>
                    <td>₱2,800</td>
                  </tr>
                  <tr>
                    <td>10-Day Package</td>
                    <td>₱3,200</td>
                    <td>₱4,200</td>
                    <td>₱5,000</td>
                  </tr>
                  <tr>
                    <td>Grooming Add-on</td>
                    <td>₱400</td>
                    <td>₱600</td>
                    <td>₱800</td>
                  </tr>
                  <tr>
                    <td>Pick-up/Drop-off</td>
                    <td colspan="3">₱300 (per trip)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <div className="pawtect-cta reveal" ref={addToRefs}>
            <h2 className="pawtect-cta__title">Reserve Your Pet's Day Today</h2>
            <p className="pawtect-cta__text">
              Give your pet a fun, safe day while you enjoy peace of mind
            </p>
            <div className="button-group">
              <button className="btn btn-primary" onClick={() => onBookService('daycare')} data-require-auth="true">
                Book a Day
              </button>
              <button className="btn btn-secondary" onClick={onSwitchToServices}>
                View All Services
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default PawtectPage
