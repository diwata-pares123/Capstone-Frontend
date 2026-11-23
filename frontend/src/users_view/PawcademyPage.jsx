import { useEffect, useRef, useState } from 'react'
import { Baby, BookOpen, Brain, Heart, PartyPopper, Repeat2, Target, Trophy, Users, Zap } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { getPricingCatalog } from '../services/bookingService.js'

const PawcademyPage = ({ onSwitchToServices, isAuthenticated, onBookService }) => {
  const revealRefs = useRef([])

  const [catalog, setCatalog] = useState(null)
  useEffect(() => {
    getPricingCatalog({})
      .then((res) => { if (res?.success && res.data) setCatalog(res.data) })
      .catch(() => {})
  }, [])
  const trainingPrices = catalog?.training?.training_types
  const basicPrice = trainingPrices?.basic ?? 15500
  const advancedPrice = trainingPrices?.advanced ?? 15500
  const bundlePrice = trainingPrices?.bundle ?? 25000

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

        .pawcademy-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawcademy-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawcademy-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawcademy-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawcademy-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }


        .pawcademy-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawcademy-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawcademy-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawcademy-content {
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
        .pawcademy-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawcademy-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawcademy-cta__text {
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
          .pawcademy-hero {
            /* top room for the floating Back button (it covered the title at 3rem) */
            padding: 4.75rem 1.5rem 3rem;
          }

          .pawcademy-hero__title {
            font-size: 2.2rem;
          }

          .pawcademy-content {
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

      <div className="pawcademy-page">
        {/* HERO */}
        <section className="pawcademy-hero">
          <div className="pawcademy-hero__blob pawcademy-hero__blob--1" />
          <div className="pawcademy-hero__blob pawcademy-hero__blob--2" />
          <BackButton onClick={onSwitchToServices} />
          <div className="pawcademy-hero__content">
            <h1 className="pawcademy-hero__title">Pawcademy</h1>
            <p className="pawcademy-hero__subtitle">Professional Pet Training</p>
          </div>
        </section>

        {/* CONTENT */}
        <main className="pawcademy-content">
          {/* Overview */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">About Pawcademy</h2>
            <p className="section__text">
              Pawcademy is dedicated to building a stronger bond between you and your pet through professional, 
              positive-reinforcement-based training. Our certified trainers use proven methods that focus on 
              understanding canine behavior and rewarding good choices, ensuring that your pet learns faster 
              and retains training better.
            </p>
            <p className="section__text">
              Whether your pet is a young puppy or an adult dog needing to break bad habits, Pawcademy tailors 
              each training program to your pet's unique personality, age, and learning style. We believe that 
              every pet has the potential to be a well-mannered, confident companion.
            </p>
          </section>

          {/* Training Programs */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Training Programs</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Baby size={32} /></div>
                <h3 className="feature-card__title">Puppy Kindergarten</h3>
                <p className="feature-card__desc">Foundation training for puppies (8 weeks - 6 months) covering basics and socialization</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><BookOpen size={32} /></div>
                <h3 className="feature-card__title">Obedience Training</h3>
                <p className="feature-card__desc">Complete obedience program teaching sit, stay, recall, heel, and leash manners</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Users size={32} /></div>
                <h3 className="feature-card__title">Socialization</h3>
                <p className="feature-card__desc">Controlled exposure to different environments, people, and other dogs</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><PartyPopper size={32} /></div>
                <h3 className="feature-card__title">Trick Classes</h3>
                <p className="feature-card__desc">Fun and entertaining tricks to keep your pet mentally stimulated</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Zap size={32} /></div>
                <h3 className="feature-card__title">Behavioral Modification</h3>
                <p className="feature-card__desc">Address aggression, anxiety, leash reactivity, and other behavior problems</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Users size={32} /></div>
                <h3 className="feature-card__title">Family Classes</h3>
                <p className="feature-card__desc">Train with your family to ensure everyone applies consistent techniques</p>
              </div>
            </div>
          </section>

          {/* Training Methods */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Our Training Philosophy</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card__icon"><Heart size={32} /></div>
                <h3 className="feature-card__title">Positive Reinforcement</h3>
                <p className="feature-card__desc">Reward-based training that encourages good behavior through praise and treats</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Brain size={32} /></div>
                <h3 className="feature-card__title">Science-Based Methods</h3>
                <p className="feature-card__desc">Training techniques backed by behavioral science and research</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Target size={32} /></div>
                <h3 className="feature-card__title">Goal-Oriented</h3>
                <p className="feature-card__desc">Clear objectives and measurable progress to track your pet's development</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Repeat2 size={32} /></div>
                <h3 className="feature-card__title">Patience & Consistency</h3>
                <p className="feature-card__desc">We work at your pet's pace with consistent, repetitive practice</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Users size={32} /></div>
                <h3 className="feature-card__title">Family Involvement</h3>
                <p className="feature-card__desc">We teach YOU to train your pet for long-term success</p>
              </div>
              <div className="feature-card">
                <div className="feature-card__icon"><Trophy size={32} /></div>
                <h3 className="feature-card__title">Certified Trainers</h3>
                <p className="feature-card__desc">All trainers are certified and continuously updated with latest techniques</p>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Training Packages & Pricing</h2>
            <div className="pricing-table">
              <table>
                <thead>
                  <tr>
                    <th>Training Type</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Basic Obedience Training</td><td>₱{basicPrice.toLocaleString()}.00</td></tr>
                  <tr><td>Advanced Obedience Training</td><td>₱{advancedPrice.toLocaleString()}.00</td></tr>
                  <tr><td>Basic + Advanced Obedience Training <em style={{ fontStyle: 'normal', color: 'var(--gold)', fontWeight: 700 }}> — Bundle, save ₱5,500</em></td><td>₱{bundlePrice.toLocaleString()}.00</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Program Details */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Program Details</h2>
            <div className="addon-groups">
              <div className="addon-group">
                <h3 className="addon-group__title">A. Basic Obedience Training</h3>
                <p className="section__text" style={{ fontSize: '0.92rem', marginBottom: '0.75rem' }}>Ideal for puppies and beginner dogs. Aims to build foundational behavior and communication skills.</p>
                <ul className="checklist" style={{ gridTemplateColumns: '1fr', marginBottom: '0.75rem' }}>
                  <li>15 sessions</li>
                  <li>45 minutes per session</li>
                  <li>Recommended: 1–3 sessions per week</li>
                </ul>
                <p className="addon-group__note">Focus Areas</p>
                <p className="section__text" style={{ fontSize: '0.9rem', marginBottom: 0 }}>Basic commands, good manners, owner communication</p>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">B. Advanced Obedience Training</h3>
                <p className="section__text" style={{ fontSize: '0.92rem', marginBottom: '0.75rem' }}>For dogs that completed basic training. Aims to refine control and responsiveness, even with distractions.</p>
                <ul className="checklist" style={{ gridTemplateColumns: '1fr', marginBottom: '0.75rem' }}>
                  <li>15 sessions</li>
                  <li>45 minutes per session</li>
                  <li>Recommended: 1–3 sessions per week</li>
                </ul>
                <p className="addon-group__note">Focus Areas</p>
                <p className="section__text" style={{ fontSize: '0.9rem', marginBottom: 0 }}>Advanced commands, behavior control, distraction training</p>
              </div>

              <div className="addon-group">
                <h3 className="addon-group__title">C. Basic + Advanced Training</h3>
                <p className="section__text" style={{ fontSize: '0.92rem', marginBottom: '0.75rem' }}>Bundle offer for continuous progression.</p>
                <ul className="checklist" style={{ gridTemplateColumns: '1fr' }}>
                  <li>Get better value (Save ₱5,500)</li>
                  <li>For continuous progression</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Training Focus Areas */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Training Focus Areas</h2>
            <p className="section__text">Programs may include:</p>
            <ul className="checklist">
              <li>Potty training</li>
              <li>Excessive barking control</li>
              <li>Leash walking / leash pulling</li>
              <li>Basic and advanced commands</li>
            </ul>
          </section>

          {/* Owner Participation */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Owner Participation</h2>
            <ul className="checklist">
              <li>Owners are encouraged to attend sessions</li>
              <li>Final session includes command turnover</li>
              <li>Training adapts to owner's preferred commands & language</li>
            </ul>
          </section>

          {/* Requirements & Schedule */}
          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Requirements</h2>
            <ul className="checklist">
              <li>Dogs must be healthy, fully vaccinated, and flea/tick-free</li>
              <li>Bring treats (for small dogs) or training leash (for large dogs)</li>
              <li>For potty training: bring potty tray or pee pads</li>
            </ul>
          </section>

          <section className="section reveal" ref={addToRefs}>
            <h2 className="section__title">Schedule Guide</h2>
            <p className="section__text">Booking is by appointment only.</p>
            <p className="section__text">Sessions may be rescheduled if the dog is unwell.</p>
          </section>

          {/* CTA */}
          <div className="pawcademy-cta reveal" ref={addToRefs}>
            <h2 className="pawcademy-cta__title">Start Your Pet's Training Journey</h2>
            <p className="pawcademy-cta__text">
              Enroll today and unlock your pet's full potential with expert guidance and positive reinforcement
            </p>
            <div className="button-group">
              <button className="btn btn-primary" onClick={() => onBookService('pawcademy')} data-require-auth="true">
                Enroll Now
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

export default PawcademyPage
