import { useEffect, useRef, useState } from 'react'
import { Bed, Bone, Car, Dog, Gamepad2, Hospital, Pill, Phone, ShowerHead, Snowflake, User, Video } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { getPricingCatalog } from '../services/bookingService.js'

// Real source of truth (GET /booking/pricing-catalog, public). catalogKey
// must match the backend's own size string exactly; display label stays
// page-owned -- only the price cells become live data.
const BOARDING_ROWS = [
  { label: 'Dog Small (7kg & Below)', catalogKey: 'Dog Small (7kg & Below)', hourly: 110, weekday: 770, weekend: 830 },
  { label: 'Dog Medium (7.01kg - 12kg)', catalogKey: 'Dog Medium (7.01kg - 12kg)', hourly: 130, weekday: 880, weekend: 940 },
  { label: 'Dog Large (12.01kg - 19kg)', catalogKey: 'Dog Large (12.01 kg - 19kg)', hourly: 170, weekday: 990, weekend: 1050 },
  { label: 'Dog XL (19.01kg - 25kg)', catalogKey: 'Dog XL (19.01kg- 25kg)', hourly: 280, weekday: 1100, weekend: 1160 },
  { label: 'Dog Giant (25.01kg - up)', catalogKey: 'Dog Giant (25.01kg - up)', hourly: 390, weekday: 1200, weekend: 1270 },
  { label: 'Cat', catalogKey: 'Cat', hourly: 110, weekday: 880, weekend: 940 },
]

const PawtelPage = ({ onSwitchToServices, isAuthenticated, onBookService }) => {
  const revealRefs = useRef([])

  const [catalog, setCatalog] = useState(null)
  useEffect(() => {
    getPricingCatalog({})
      .then((res) => { if (res?.success && res.data) setCatalog(res.data) })
      .catch(() => {})
  }, [])
  const boardingTable = catalog?.boarding?.pricing_table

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

        .pawtel-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawtel-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawtel-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawtel-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawtel-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }


        .pawtel-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawtel-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawtel-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawtel-content {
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
        .pawtel-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawtel-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawtel-cta__text {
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
          .pawtel-hero {
            /* top room for the floating Back button (it covered the title at 3rem) */
            padding: 4.75rem 1.5rem 3rem;
          }

          .pawtel-hero__title {
            font-size: 2.2rem;
          }

          .pawtel-content {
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

      <div className="pawtel-page">
        {/* HERO */}
        <section className="pawtel-hero">
          <div className="pawtel-hero__blob pawtel-hero__blob--1" />
          <div className="pawtel-hero__blob pawtel-hero__blob--2" />
          <BackButton onClick={onSwitchToServices} />
          <div className="pawtel-hero__content">
            <h1 className="pawtel-hero__title">Pawtel</h1>
            <p className="pawtel-hero__subtitle">Premium Pet Hotel</p>
          </div>
        </section>

        {/* CONTENT */}
        <main className="pawtel-content">
          {/* Overview */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">About Pawtel</h2>
            <p className="section__text">
              Pawtel is your pet's home away from home. Whether you're traveling, working late, or just need someone to 
              keep your furry friend company, our premium pet hotel and daycare facility provides the perfect solution. 
              With luxurious accommodations, expert staff, and round-the-clock care, your pet will feel like royalty.
            </p>
            <p className="section__text">
              We understand that leaving your pet can be stressful. That's why we've designed Pawtel to feel like a 
              second home—with comfortable suites, engaging activities, and constant supervision to ensure your pet's 
              safety, happiness, and well-being.
            </p>
          </section>

          {/* Services */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Our Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Bed size={32} /></div>
                <h3 className="feature-card__title">Private Suites</h3>
                <p className="feature-card__desc">Comfortable, climate-controlled rooms with premium bedding and proper ventilation</p>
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
                    <th>Pet Size</th>
                    <th>Hourly</th>
                    <th>Weekday</th>
                    <th>Weekend</th>
                  </tr>
                </thead>
                <tbody>
                  {BOARDING_ROWS.map((row) => {
                    const live = boardingTable?.[row.catalogKey]
                    const hourly = live?.Hourly ?? row.hourly
                    const weekday = live?.Weekday ?? row.weekday
                    const weekend = live?.Weekend ?? row.weekend
                    return (
                      <tr key={row.catalogKey}><td>{row.label}</td><td>₱{hourly.toLocaleString()}.00</td><td>₱{weekday.toLocaleString()}.00</td><td>₱{weekend.toLocaleString()}.00</td></tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* What's Included */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">What's Included</h2>
            <ul className="checklist">
              <li>24/7 stay-in pet attendant</li>
              <li>Shared CCTV access</li>
              <li>Regular updates (photos/videos upon request)</li>
              <li>Air-conditioned facility</li>
              <li>Daily sanitation + UV & ozone sterilization</li>
              <li>Pet bed and feeding bowls</li>
              <li>Meal and water service</li>
              <li>Routine potty breaks</li>
              <li>Playtime and enrichment</li>
              <li>Outdoor walks (upon approval)</li>
            </ul>
          </section>

          {/* Add-ons */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Add-ons</h2>
            <div className="addon-groups">
              <div className="addon-group">
                <ul className="addon-list">
                  <li><span>Wet food refrigeration</span><strong>₱50/day</strong></li>
                  <li><span>Food reheating</span><strong>₱50/meal</strong></li>
                  <li><span>Vitamins/supplements</span><strong>No charge</strong></li>
                  <li><span>Medication administration</span><strong>For approval</strong></li>
                  <li><span>In-house human-grade pet food</span><strong>Upon request</strong></li>
                </ul>
              </div>
              <div className="addon-group">
                <h3 className="addon-group__title">Promos / Freebies</h3>
                <ul className="addon-list">
                  <li><span>Complimentary bath & dry</span><strong>3+ nights stay</strong></li>
                  <li><span>Complimentary full grooming</span><strong>7+ nights stay</strong></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Requirements */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Requirements</h2>
            <p className="section__text">Please bring:</p>
            <ul className="checklist">
              <li>Updated vaccination card</li>
              <li>Meals + feeding instructions</li>
              <li>Leash or carrier</li>
              <li>Poop bags</li>
            </ul>
            <p className="section__text" style={{ marginTop: '1rem' }}>
              Highly recommended: your pet's own bed, bowls, toys, and comfort items.
            </p>
          </section>

          {/* Admission Policies */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Admission Policies</h2>
            <ul className="checklist">
              <li>Pets must be healthy and parasite-free</li>
              <li>Not allowed: pets in heat or pregnant</li>
              <li>Senior pets (10+ years) subject to approval</li>
              <li>Vaccinations required (rabies, 5-in-1, bordetella, etc.)</li>
              <li>50% reservation fee required</li>
            </ul>
          </section>

          {/* Stay Terms */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Stay Terms</h2>
            <ul className="checklist">
              <li>Standard hotel stay: 24 hours</li>
              <li>Early check-in before 9AM: +₱500</li>
              <li>Late check-out after 6PM: +₱500 + hourly rates</li>
              <li>5-minute grace period applies</li>
            </ul>
          </section>

          {/* Safety & Care */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Safety & Care</h2>
            <p className="section__text">We maintain strict cleanliness and safety protocols:</p>
            <ul className="checklist">
              <li>Sanitized feeding equipment</li>
              <li>Proper food storage</li>
              <li>Daily UV & ozone disinfection</li>
              <li>Secure storage of pet belongings</li>
              <li>Continuous monitoring by staff</li>
            </ul>
          </section>

          {/* Emergency Protocols */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Emergency Protocols</h2>
            <p className="section__text">
              In case of emergency, we will immediately contact you. If unreachable, your pet will be brought to a veterinarian to ensure their safety and well-being.
            </p>
            <p className="section__text">
              When your pet experiences vomiting or diarrhea, veterinary assistance will be sought — no compromise.
            </p>
            <p className="section__text">
              Any veterinary expenses will be billed accordingly unless caused by handling under our care.
            </p>
          </section>

          {/* CTA */}
          <div className="pawtel-cta reveal" ref={addToRefs}>
            <h2 className="pawtel-cta__title">Reserve Your Pet's Stay Today</h2>
            <p className="pawtel-cta__text">
              Give your pet the vacation they deserve while you enjoy peace of mind
            </p>
            <div className="button-group">
              <button className="btn btn-primary" onClick={() => onBookService('pawtel')} data-require-auth="true">
                Book a Stay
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

export default PawtelPage
