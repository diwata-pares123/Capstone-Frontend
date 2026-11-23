import { useEffect, useRef, useState } from 'react'
import { Bath, CircleDot, FlaskConical, Heart, Scissors, Smile, Sparkles, Stethoscope, Timer, User } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { getPricingCatalog } from '../services/bookingService.js'

// Real source of truth (GET /booking/pricing-catalog, now public -- no
// token needed, same endpoint ServiceBookingPage.jsx's booking form uses).
// catalogKey must match the backend's own size string exactly; the display
// label here stays page-owned and untouched even if it differs cosmetically
// (e.g. spacing) -- only the price cells become live data.
const GROOMING_ROWS = [
  { label: 'Dog Small (7kg & Below)', catalogKey: 'Dog Small (7kg & Below)', bath: 330, full: 600 },
  { label: 'Dog Medium (7.01kg - 12kg)', catalogKey: 'Dog Medium (7.01kg - 12kg)', bath: 440, full: 700 },
  { label: 'Dog Large (12.01kg - 19kg)', catalogKey: 'Dog Large (12.01 kg - 19kg)', bath: 550, full: 940 },
  { label: 'Dog XL (19.01kg - 25kg)', catalogKey: 'Dog XL (19.01kg- 25kg)', bath: 660, full: 1050 },
  { label: 'Dog Giant (25.01kg - up)', catalogKey: 'Dog Giant (25.01kg - up)', bath: 770, full: 1150 },
  { label: 'Cat', catalogKey: 'Cat', bath: 550, full: 820 },
]

const PawlorPage = ({ onSwitchToServices, isAuthenticated, onBookGrooming }) => {
  const revealRefs = useRef([])

  const [catalog, setCatalog] = useState(null)
  useEffect(() => {
    getPricingCatalog({})
      .then((res) => { if (res?.success && res.data) setCatalog(res.data) })
      .catch(() => {})
  }, [])
  const groomingTable = catalog?.grooming?.pricing_table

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

        .pawlor-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawlor-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawlor-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawlor-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawlor-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }


        .pawlor-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawlor-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawlor-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawlor-content {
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

        /* ========== CHECKLIST ========== */
        .checklist {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 0.6rem 1.5rem;
        }

        .checklist li {
          position: relative;
          padding-left: 1.5rem;
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-light);
        }

        .checklist li::before {
          content: '✔';
          position: absolute;
          left: 0;
          color: var(--teal);
          font-weight: 700;
        }

        /* ========== ADD-ON GROUPS ========== */
        .addon-groups {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .addon-group {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
        }

        .addon-group__title {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.75rem;
        }

        .addon-group__note {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--gold);
          margin: 0.75rem 0 0.4rem;
        }

        .addon-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .addon-list li {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
          font-size: 0.92rem;
          color: var(--text);
          padding-bottom: 0.5rem;
          border-bottom: 1px dashed rgba(0,0,0,0.08);
        }

        .addon-list li:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .addon-list li span { flex: 1; }
        .addon-list li em { display: block; font-size: 0.8rem; font-style: normal; color: var(--text-light); margin-top: 0.15rem; }
        .addon-list li strong { color: var(--teal); font-weight: 700; white-space: nowrap; }

        /* ========== CTA ========== */
        .pawlor-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawlor-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawlor-cta__text {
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
          .pawlor-hero {
            /* top room for the floating Back button (it covered the title at 3rem) */
            padding: 4.75rem 1.5rem 3rem;
          }

          .pawlor-hero__title {
            font-size: 2.2rem;
          }

          .pawlor-content {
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

      <div className="pawlor-page">
        {/* HERO */}
        <section className="pawlor-hero">
          <div className="pawlor-hero__blob pawlor-hero__blob--1" />
          <div className="pawlor-hero__blob pawlor-hero__blob--2" />
          <BackButton onClick={onSwitchToServices} />
          <div className="pawlor-hero__content">
            <h1 className="pawlor-hero__title">Pawlor</h1>
            <p className="pawlor-hero__subtitle">Premium Grooming & Spa</p>
          </div>
        </section>

        {/* CONTENT */}
        <main className="pawlor-content">
          {/* Overview */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">About Pawlor</h2>
            <p className="section__text">
              At Pawlor, we believe that grooming is more than just a spa treatment—it's an essential part of your pet's 
              overall health and happiness. Our team of certified professional groomers uses only premium, pet-safe products 
              and the latest grooming techniques to ensure your furry friend leaves our salon looking and feeling their absolute best.
            </p>
            <p className="section__text">
              With years of experience handling pets of all breeds, sizes, and temperaments, we create a calm, stress-free 
              environment where your pets feel safe and cared for. From routine maintenance to breed-specific styling, we're 
              dedicated to maintaining your pet's hygiene and enhancing their natural beauty.
            </p>
          </section>

          {/* Services */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Our Grooming Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Bath size={32} /></div>
                <h3 className="feature-card__title">Full Spa Treatment</h3>
                <p className="feature-card__desc">Luxurious bath with premium shampoos, deep conditioning, and therapeutic massage</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Scissors size={32} /></div>
                <h3 className="feature-card__title">Breed-Specific Styling</h3>
                <p className="feature-card__desc">Expert haircuts tailored to your pet's breed standards and your preferences</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Scissors size={32} /></div>
                <h3 className="feature-card__title">Nail Care</h3>
                <p className="feature-card__desc">Professional nail trimming and filing to maintain healthy paw health</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><CircleDot size={32} /></div>
                <h3 className="feature-card__title">Ear Cleaning</h3>
                <p className="feature-card__desc">Gentle ear cleaning and maintenance to prevent infections and issues</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Smile size={32} /></div>
                <h3 className="feature-card__title">Dental Care</h3>
                <p className="feature-card__desc">Teeth cleaning and oral hygiene treatments for fresh breath and healthy gums</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Sparkles size={32} /></div>
                <h3 className="feature-card__title">De-shedding Treatment</h3>
                <p className="feature-card__desc">Specialized treatment to reduce shedding and keep coats healthy and vibrant</p>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Service Pricing</h2>
            <div className="pricing-table">
              <table>
                <thead>
                  <tr>
                    <th>Pet Size</th>
                    <th>Bath & Blow-Dry / Full Shave Only</th>
                    <th>Full Grooming</th>
                  </tr>
                </thead>
                <tbody>
                  {GROOMING_ROWS.map((row) => {
                    const live = groomingTable?.[row.catalogKey]
                    const bath = live?.['Bath & Blow-Dry / Full Shave Only'] ?? row.bath
                    const full = live?.['Full Grooming'] ?? row.full
                    return (
                      <tr key={row.catalogKey}><td>{row.label}</td><td>₱{bath.toLocaleString()}.00</td><td>₱{full.toLocaleString()}.00</td></tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Full Grooming Inclusions */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Full Grooming Inclusions</h2>
            <ul className="checklist">
              <li>Full body cut</li>
              <li>Bath & blow-dry</li>
              <li>Nail clipping & filing</li>
              <li>Ear cleaning</li>
              <li>Face trim</li>
              <li>Paw pads shaving</li>
              <li>Sanitary trim</li>
              <li>Toothbrush service</li>
              <li>Cologne</li>
            </ul>
          </section>

          {/* Upgrades & Add-ons */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Upgrades & Add-ons</h2>
            <p className="section__text">Avail of upgrades at the salon.</p>
            <div className="addon-groups">
              <div className="addon-group">
                <h3 className="addon-group__title">Upgrades</h3>
                <ul className="addon-list">
                  <li><span>Styled Cut <em>(Puppy cut, poodle feet, bear cut, full body, lion cut, summer cut with round face)</em></span><strong>+₱200</strong></li>
                  <li><span>Creative Cut <em>(Breed-specific haircut, Asian fusion, style of choice — reference photo required)</em></span><strong>+₱500</strong></li>
                </ul>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">A la Carte Services</h3>
                <ul className="addon-list">
                  <li><span>Nail trim & file</span><strong>₱100</strong></li>
                  <li><span>Ear cleaning</span><strong>₱100</strong></li>
                  <li><span>Paw pads trim</span><strong>₱100</strong></li>
                  <li><span>Face/head trim</span><strong>₱150</strong></li>
                  <li><span>Sanitary trim</span><strong>₱150</strong></li>
                  <li><span>Anal sac draining</span><strong>₱150</strong></li>
                  <li><span>Toothbrush service</span><strong>₱100</strong></li>
                  <li><span>Toothbrush</span><strong>₱30</strong></li>
                </ul>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">Detangling / Deshedding</h3>
                <ul className="addon-list">
                  <li><span>Light</span><strong>₱300</strong></li>
                  <li><span>Moderate</span><strong>₱400</strong></li>
                  <li><span>Heavy</span><strong>₱600</strong></li>
                  <li><span>Extreme</span><strong>For shaving</strong></li>
                </ul>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">Coat Care & Treatments</h3>
                <p className="addon-group__note">Hydra Professional System</p>
                <ul className="addon-list">
                  <li><span>Keratin Treatment</span><strong>₱200</strong></li>
                  <li><span>Volumizing Treatment</span><strong>₱200</strong></li>
                  <li><span>Detox Mud Treatment</span><strong>₱500</strong></li>
                </ul>
                <p className="addon-group__note">Hyponic Hypoallergenic System</p>
                <ul className="addon-list">
                  <li><span>Whitening Treatment</span><strong>₱200</strong></li>
                </ul>
                <p className="addon-group__note">Vet Expert Specialist</p>
                <ul className="addon-list">
                  <li><span>Medicated Bath</span><strong>₱300</strong></li>
                </ul>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">Spa Add-ons</h3>
                <ul className="addon-list">
                  <li><span>Aromatherapy Spa Ritual</span><strong>₱1,000</strong></li>
                  <li><span>Relaxation Hand Massage</span><strong>₱200</strong></li>
                  <li><span>Low Noise Cozy Dryer Box</span><strong>₱200</strong></li>
                  <li><span>Hydro Spa Bath <em>(Jacuzzi Massage)</em></span><strong>₱500</strong></li>
                </ul>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">Hair Dye</h3>
                <p className="addon-group__note">One Color</p>
                <ul className="addon-list">
                  <li><span>Ears / Tail / Paws</span><strong>₱300</strong></li>
                  <li><span>Ears + Tail + Paws</span><strong>₱600</strong></li>
                </ul>
                <p className="addon-group__note">Ombre</p>
                <ul className="addon-list">
                  <li><span>Ears / Tail / Paws</span><strong>₱600</strong></li>
                  <li><span>Full set</span><strong>₱1,000</strong></li>
                  <li><span>Creative styling</span><strong>For inquiry</strong></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Reminders & Policies */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Friendly Reminders</h2>
            <ul className="checklist">
              <li>Pets must be at least 6 months old with complete vaccinations</li>
              <li>Pets must be free from illness, injury, and parasites</li>
              <li>Walk-ins are not guaranteed</li>
              <li>A ₱100 non-refundable booking fee is required to secure your slot (deductible from final bill)</li>
            </ul>
          </section>

          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Emergency Protocols</h2>
            <p className="section__text">In case of emergency, we will immediately contact you.</p>
            <p className="section__text">If unreachable, your pet will be brought to a veterinarian to ensure their safety and wellbeing.</p>
            <p className="section__text">Any related veterinary expenses will be added to the final bill unless caused by handling under our care.</p>
          </section>

          {/* Why Choose */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Why Choose Pawlor?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><User size={32} /></div>
                <h3 className="feature-card__title">Certified Groomers</h3>
                <p className="feature-card__desc">Our team consists of certified professional groomers with extensive training</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><FlaskConical size={32} /></div>
                <h3 className="feature-card__title">Premium Products</h3>
                <p className="feature-card__desc">We only use hypoallergenic, pet-safe grooming products</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Smile size={32} /></div>
                <h3 className="feature-card__title">Stress-Free Experience</h3>
                <p className="feature-card__desc">Calm environment with gentle handling techniques</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Stethoscope size={32} /></div>
                <h3 className="feature-card__title">Health Conscious</h3>
                <p className="feature-card__desc">We monitor your pet's skin and coat health during every session</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Timer size={32} /></div>
                <h3 className="feature-card__title">Quick Turnaround</h3>
                <p className="feature-card__desc">Efficient service without compromising on quality</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Heart size={32} /></div>
                <h3 className="feature-card__title">Pet Lovers</h3>
                <p className="feature-card__desc">We genuinely care about your pet's wellbeing</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="pawlor-cta reveal" ref={addToRefs}>
            <h2 className="pawlor-cta__title">Ready to Pamper Your Pet?</h2>
            <p className="pawlor-cta__text">
              Book a grooming session today and let your furry friend experience the Pawlor difference
            </p>
            <div className="button-group">
              <button className="btn btn-primary" onClick={onBookGrooming} data-require-auth="true">
                Book Grooming Session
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

export default PawlorPage
