import { useEffect, useRef, useState } from 'react'
import { Ambulance, Apple, Baby, Building2, CalendarClock, ClipboardCheck, DollarSign, Handshake, Heart, Hospital, Image, Microscope, Pill, ScanSearch, Search, Stethoscope, Syringe, User } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { getPricingCatalog } from '../services/bookingService.js'

// Real source of truth (GET /booking/pricing-catalog, public). medication
// and minor_procedures show a variability range in this marketing copy
// ("varies by type up to...") that the catalog has no upper bound for --
// only their base price (the left/lower number) comes from live data.
const VET_SERVICE_ROWS = [
  { label: 'General Consultation', catalogKey: 'general_consult', price: 500 },
  { label: 'Routine Physical Exam', catalogKey: 'routine_exam', price: 600 },
  { label: 'Vaccination (per shot)', catalogKey: 'vaccination', price: 300 },
  { label: 'Health Certificate', catalogKey: 'health_certificate', price: 400 },
  { label: 'Laboratory Tests (Blood Work)', catalogKey: 'lab_tests', price: 1200 },
  { label: 'X-rays', catalogKey: 'xray', price: 800 },
  { label: 'Dental Cleaning', catalogKey: 'dental_cleaning', price: 2000 },
]

const VetConsultationsPage = ({ onSwitchToServices, isAuthenticated, onBookService }) => {
  const revealRefs = useRef([])

  const [catalog, setCatalog] = useState(null)
  useEffect(() => {
    getPricingCatalog({})
      .then((res) => { if (res?.success && res.data) setCatalog(res.data) })
      .catch(() => {})
  }, [])
  const vetAddOns = catalog?.vet_consultations?.add_ons
  const medicationBase = vetAddOns?.medication ?? 300
  const minorProceduresBase = vetAddOns?.minor_procedures ?? 1000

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

        .vet-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .vet-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .vet-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .vet-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .vet-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }


        .vet-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .vet-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .vet-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .vet-content {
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
        .vet-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .vet-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .vet-cta__text {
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
          .vet-hero {
            /* top room for the floating Back button (it covered the title at 3rem) */
            padding: 4.75rem 1.5rem 3rem;
          }

          .vet-hero__title {
            font-size: 2.2rem;
          }

          .vet-content {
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

      <div className="vet-page">
        {/* HERO */}
        <section className="vet-hero">
          <div className="vet-hero__blob vet-hero__blob--1" />
          <div className="vet-hero__blob vet-hero__blob--2" />
          <BackButton onClick={onSwitchToServices} />
          <div className="vet-hero__content">
            <h1 className="vet-hero__title">Vet Consultation</h1>
            <p className="vet-hero__subtitle">Vet Consultations</p>
          </div>
        </section>

        {/* CONTENT */}
        <main className="vet-content">
          {/* Overview */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">About Our Veterinary Services</h2>
            <p className="section__text">
              Your pet's health is our top priority. Our team of licensed veterinarians provides compassionate, 
              comprehensive medical care to ensure your beloved companion lives a long, healthy, and happy life. 
              From routine check-ups to specialized treatments, we're equipped to handle all your pet's healthcare needs.
            </p>
            <p className="section__text">
              We believe in preventive medicine and educating pet owners about proper nutrition, exercise, and health 
              maintenance. Our state-of-the-art facility is equipped with modern diagnostic tools to quickly and accurately 
              assess your pet's condition.
            </p>
          </section>

          {/* Services */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Veterinary Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Search size={32} /></div>
                <h3 className="feature-card__title">Routine Check-ups</h3>
                <p className="feature-card__desc">Comprehensive physical exams and health assessments for early disease detection</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Syringe size={32} /></div>
                <h3 className="feature-card__title">Vaccinations</h3>
                <p className="feature-card__desc">Complete vaccination schedules to protect against common diseases</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><ClipboardCheck size={32} /></div>
                <h3 className="feature-card__title">Health Certificates</h3>
                <p className="feature-card__desc">Official health documentation for travel and pet registration</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Microscope size={32} /></div>
                <h3 className="feature-card__title">Laboratory Tests</h3>
                <p className="feature-card__desc">Blood work, urinalysis, and other diagnostic tests for accurate diagnosis</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Stethoscope size={32} /></div>
                <h3 className="feature-card__title">Minor Procedures</h3>
                <p className="feature-card__desc">Wound treatment, foreign body removal, and other outpatient procedures</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Pill size={32} /></div>
                <h3 className="feature-card__title">Prescription & Medications</h3>
                <p className="feature-card__desc">Prescribed medications with detailed instructions for optimal pet health</p>
              </div>
            </div>
          </section>

          {/* Specialized Services */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Specialized Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><ScanSearch size={32} /></div>
                <h3 className="feature-card__title">Dental Care</h3>
                <p className="feature-card__desc">Professional cleaning and dental treatment to prevent oral diseases</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Image size={32} /></div>
                <h3 className="feature-card__title">X-rays & Imaging</h3>
                <p className="feature-card__desc">Digital radiography for detailed internal examination and diagnosis</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Ambulance size={32} /></div>
                <h3 className="feature-card__title">Emergency Care</h3>
                <p className="feature-card__desc">Urgent care services for accidents, injuries, and acute illnesses</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Apple size={32} /></div>
                <h3 className="feature-card__title">Nutritional Counseling</h3>
                <p className="feature-card__desc">Expert advice on proper diet and supplements for optimal health</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Stethoscope size={32} /></div>
                <h3 className="feature-card__title">Chronic Disease Management</h3>
                <p className="feature-card__desc">Ongoing care for conditions like diabetes, arthritis, and kidney disease</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Baby size={32} /></div>
                <h3 className="feature-card__title">Geriatric Care</h3>
                <p className="feature-card__desc">Specialized care for senior pets to ensure comfort and quality of life</p>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Why Choose Our Vet Services?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><User size={32} /></div>
                <h3 className="feature-card__title">Licensed Veterinarians</h3>
                <p className="feature-card__desc">Experienced, licensed professionals with years of pet care expertise</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Building2 size={32} /></div>
                <h3 className="feature-card__title">Modern Facility</h3>
                <p className="feature-card__desc">State-of-the-art equipment and sterile environment for best outcomes</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Heart size={32} /></div>
                <h3 className="feature-card__title">Compassionate Care</h3>
                <p className="feature-card__desc">We treat your pet like our own with gentle handling and patience</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Handshake size={32} /></div>
                <h3 className="feature-card__title">Communication</h3>
                <p className="feature-card__desc">We keep you informed and involved in all treatment decisions</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><CalendarClock size={32} /></div>
                <h3 className="feature-card__title">Convenient Hours</h3>
                <p className="feature-card__desc">Extended hours and flexible scheduling for your convenience</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><DollarSign size={32} /></div>
                <h3 className="feature-card__title">Affordable Care</h3>
                <p className="feature-card__desc">Quality veterinary services at competitive prices</p>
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
                    <th>Service</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {VET_SERVICE_ROWS.map((row) => (
                    <tr key={row.catalogKey}>
                      <td>{row.label}</td>
                      <td>₱{(vetAddOns?.[row.catalogKey] ?? row.price).toLocaleString()}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>Medication (varies by type)</td>
                    <td>₱{medicationBase.toLocaleString()}-1,500</td>
                  </tr>
                  <tr>
                    <td>Minor Procedures</td>
                    <td>₱{minorProceduresBase.toLocaleString()}-3,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <div className="vet-cta reveal" ref={addToRefs}>
            <h2 className="vet-cta__title">Schedule Your Pet's Appointment</h2>
            <p className="vet-cta__text">
              Give your pet the professional veterinary care they deserve. Book a consultation today.
            </p>
            <div className="button-group">
              <button className="btn btn-primary" onClick={() => onBookService('vet')} data-require-auth="true">
                Book Consultation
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

export default VetConsultationsPage
