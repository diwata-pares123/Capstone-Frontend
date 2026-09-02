import { useState, useEffect, useRef } from 'react'
import { ConciergeBell, Scissors } from 'lucide-react'

const AboutUsPage = ({ scrollTarget }) => {
  const revealRefs = useRef([])
  const faqSectionRef = useRef(null)
  const faqTitleRef = useRef(null)
  const mapSectionRef = useRef(null)
  const mapTitleRef = useRef(null)
  const teamSectionRef = useRef(null)
  const [openFaq, setOpenFaq] = useState(-1)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    revealRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (scrollTarget?.section === 'faq' && faqTitleRef.current) {
      faqTitleRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [scrollTarget])

  useEffect(() => {
    if (scrollTarget?.section === 'map' && mapTitleRef.current) {
      mapTitleRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [scrollTarget])

  useEffect(() => {
    if (scrollTarget?.section === 'team' && teamSectionRef.current) {
      teamSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [scrollTarget])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: (
        <>
          We offer a comprehensive range of pet care services including boutique pet hotel, daycare, luxury grooming & spa, veterinary care (vaccinations), professional dog training, and in-store pet essentials.
        </>
      ),
    },
    {
      question: 'What are your service hours?',
      answer: (
        <>
          <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><strong>Pawtel</strong> (pet hotel) is open <strong>24 hours</strong> a day, even during the holidays. Walk-ins are encouraged between <strong>9:00 A.M. to 6:00 P.M.</strong> Early check-in and late check-out fees apply before and after those times, respectively.</li>
            <li><strong>Pawlor</strong> (luxury grooming & spa) is open daily, including holidays, from <strong>10:00 A.M. to 7:00 P.M.</strong> While walk-ins are welcome, we encourage scheduling online through our <strong>Bookings</strong> page to ensure your slot is reserved. A <strong>₱100 non-refundable deposit</strong> is required to secure your slot and will be deducted from your final bill.</li>
            <li><strong>Pawtect</strong> (daycare) is open by appointment or reservation.</li>
            <li><strong>Pawcademy</strong> (dog training) hours are scheduled by appointment only.</li>
            <li><strong>Vet Consultations</strong> are available by appointment with flexible scheduling through our veterinary team.</li>
            <li><strong>Pawvide</strong> (in-store pet essentials) is open from <strong>9:00 A.M. to 6:00 P.M.</strong></li>
          </ul>
        </>
      ),
    },
    {
      question: 'Do you also accept hourly stays?',
      answer: (
        <>
          Yes, we do. Our daycare service offers hourly rates for both walk-ins and online bookings via our <strong>Bookings</strong> page.
        </>
      ),
    },
    {
      question: 'Do you have any restrictions for accommodating pets?',
      answer: (
        <>
          <p style={{ marginBottom: '0.75rem' }}>Yes — this is to ensure all accommodated pets remain risk-free.</p>
          <p style={{ marginBottom: '0.5rem', fontWeight: 700, color: 'var(--teal)' }}>Key Restrictions:</p>
          <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <li>Pets with incomplete <strong>vaccinations</strong></li>
            <li>Pets with ticks, fleas, and other internal and external <strong>parasites</strong></li>
            <li>Pets with <strong>illnesses</strong>, <strong>injuries</strong>, and <strong>ongoing medications</strong></li>
            <li>Pets with extreme <strong>aggression</strong></li>
            <li>Pets who are <strong>in heat</strong>, <strong>lactating</strong>, or <strong>pregnant</strong></li>
            <li>Pets <strong>younger than 6 months</strong> old</li>
          </ul>
          <p style={{ marginTop: '0.75rem' }}>Pets over 10 years old require a quick safety assessment before their stay.</p>
        </>
      ),
    },
    {
      question: 'Where are you located?',
      answer: (
        <>
          Pawsitive is located on the <strong>3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City</strong>, an area surrounded by many nearby establishments including restaurants, wellness clinics, and other lifestyle destinations.
        </>
      ),
    },
    {
      question: 'How can I book a service?',
      answer: (
        <>
          You may book through our website's <strong>Bookings</strong> page or contact us directly through our <strong>Facebook Messenger</strong> for assistance.
        </>
      ),
    },
    {
      question: 'Do you provide updates on our pets during their stay or visit?',
      answer: (
        <>
          Yes. We can provide scheduled updates, photos, or video calls upon the request of pet owners.
        </>
      ),
    },
  ]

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
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .about-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .about-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 5rem 2rem 6rem;
          text-align: center;
          overflow: hidden;
        }

        .about-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .about-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .about-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .about-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .about-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .about-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .about-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .about-hero__title span { color: var(--gold); }

        .about-hero__subtitle {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .about-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .about-tagline-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 3rem;
          text-align: center;
          box-shadow: var(--shadow-md);
          margin-bottom: 3rem;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
          overflow: hidden;
        }

        .about-tagline-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--teal), var(--gold));
        }

        .about-tagline {
          font-size: 1.8rem;
          font-weight: 700;
          font-style: italic;
          color: var(--teal);
          margin-bottom: 1.25rem;
        }

        .about-tagline span { color: var(--gold); }

        .about-intro {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          max-width: 800px;
          margin: 0 auto;
        }

        .about-sections {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .about-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .about-card__icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(201,169,110,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .about-card__title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1rem;
        }

        .about-card__text {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--text-light);
        }

        .about-contact__list {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
          margin-top: 1.5rem;
        }

        .about-contact__item {
          display: flex;
          align-items: flex-start;
          gap: 0.875rem;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-light);
        }

        .about-contact__icon {
          width: 20px;
          height: 20px;
          color: var(--gold);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .about-contact__label {
          font-weight: 700;
          color: var(--teal);
        }

        /* Meet the Team Section */
        .about-team {
          scroll-margin-top: 88px;
          margin-bottom: 3rem;
        }

        .about-team__card {
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          border: 1px solid rgba(0,0,0,0.04);
          overflow: hidden;
        }

        .about-team__header {
          padding: 2.5rem 2.5rem 1.5rem;
          text-align: center;
          background: linear-gradient(180deg, rgba(201,169,110,0.08) 0%, transparent 100%);
        }

        .about-team__brand {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          color: var(--gold);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .about-team__brand-icon {
          width: 16px;
          height: 16px;
        }

        .about-team__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.75rem;
          letter-spacing: 0.5px;
        }

        .about-team__subtitle {
          font-size: 1rem;
          color: var(--text-light);
          max-width: 560px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .about-team__body {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 1.5rem 2.5rem 2.5rem;
        }

        .about-team__roles {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
          width: 100%;
          order: 2;
        }

        .about-team__role {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem;
          border-radius: var(--radius-md);
          background: var(--cream);
          border: 1px solid rgba(201,169,110,0.12);
          transition: all 0.3s ease;
        }

        .about-team__role:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-sm);
          border-color: rgba(201,169,110,0.25);
        }

        .about-team__role-icon {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--white);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
        }

        .about-team__role-content {
          flex: 1;
        }

        .about-team__role-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.35rem;
        }

        .about-team__role-desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }

        .about-team__role-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .about-team__role-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          background: rgba(201,169,110,0.12);
          padding: 0.3rem 0.7rem;
          border-radius: 999px;
        }

        .about-team__visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          order: 1;
        }

        .about-team__visual::before {
          content: '';
          position: absolute;
          inset: -1rem;
          background: var(--cream);
          border-radius: var(--radius-lg);
          z-index: 0;
        }

        .about-team__image {
          position: relative;
          z-index: 1;
          width: min(100%, 720px);
          height: auto;
          max-height: 420px;
          object-fit: cover;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-md);
          border: 1px solid rgba(0,0,0,0.04);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .about-team__image:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 768px) {
          .about-team__header {
            padding: 1.75rem 1.5rem 1rem;
          }
          .about-team__title {
            font-size: 1.6rem;
          }
          .about-team__subtitle {
            font-size: 0.95rem;
          }
          .about-team__body {
            gap: 1.75rem;
            padding: 1rem 1.5rem 1.75rem;
          }
          .about-team__roles {
            grid-template-columns: 1fr;
          }
          .about-team__role {
            padding: 1rem;
          }
          .about-team__role-icon {
            width: 44px;
            height: 44px;
          }
          .about-team__role-name {
            font-size: 0.95rem;
          }
          .about-team__image {
            max-height: 300px;
          }
        }

        /* FAQ Section */
        .about-faq {
          scroll-margin-top: 88px;
          margin-bottom: 3rem;
        }

        .about-faq__title {
          scroll-margin-top: 88px;
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .about-faq__list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .about-faq__item {
          background: var(--white);
          border-bottom: 1px solid rgba(201,169,110,0.35);
          transition: background 0.2s;
        }

        .about-faq__item:first-child {
          border-top: 1px solid rgba(201,169,110,0.35);
        }

        .about-faq__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.1rem 1.25rem;
          cursor: pointer;
          user-select: none;
        }

        .about-faq__question {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--teal);
          line-height: 1.4;
        }

        .about-faq__arrow {
          flex-shrink: 0;
          color: var(--gold);
          transition: transform 0.3s;
        }

        .about-faq__item--open .about-faq__arrow {
          transform: rotate(180deg);
        }

        .about-faq__body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s ease;
          padding: 0 1.25rem;
        }

        .about-faq__item--open .about-faq__body {
          max-height: none;
          padding: 0 1.25rem 1.25rem;
        }

        .about-faq__answer {
          font-size: 0.98rem;
          line-height: 1.75;
          color: var(--text-light);
        }

        .about-faq__answer strong {
          color: var(--teal);
        }

        .about-faq__answer ul {
          list-style: disc;
        }

        .about-faq__answer li::marker {
          color: var(--gold);
        }

        /* Map Section */
        .about-map {
          scroll-margin-top: 88px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          overflow: hidden;
          margin-bottom: 3rem;
          border: 1px solid rgba(0,0,0,0.04);
        }

        .about-map__header {
          padding: 1.75rem 2rem 0.5rem;
          text-align: center;
        }

        .about-map__title {
          scroll-margin-top: 88px;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.25rem;
        }

        .about-map__subtitle {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        .about-map__frame {
          width: 100%;
          height: 420px;
          border: none;
          display: block;
        }

        .about-map__footer {
          padding: 1rem 2rem 1.5rem;
          text-align: center;
        }

        .about-map__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--teal);
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }

        .about-map__link:hover {
          color: var(--gold);
        }

        .about-footer {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          border-radius: var(--radius-lg);
          padding: 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .about-footer__text {
          font-size: 1.2rem;
          font-weight: 700;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .about-hero__blob--1 { width: 250px; height: 250px; }
          .about-hero__blob--2 { width: 180px; height: 180px; }
          .about-content { padding: 3rem 1.5rem; }
          .about-tagline-card { padding: 2rem 1.5rem; }
          .about-tagline { font-size: 1.4rem; }
          .about-sections { grid-template-columns: 1fr; gap: 1.5rem; }
          .about-card { padding: 1.75rem; }
          .about-hero__title { font-size: 2.4rem; }
          .about-faq__title { font-size: 1.35rem; }
          .about-faq__question { font-size: 0.95rem; }
          .about-faq__answer { font-size: 0.9rem; }
          .about-faq__header { padding: 1rem; }
          .about-faq__item--open .about-faq__body { padding: 0 1rem 1rem; }
          .about-map__frame { height: 300px; }
          .about-map__header { padding: 1.25rem 1.5rem 0.25rem; }
          .about-map__footer { padding: 0.75rem 1.5rem 1.25rem; }
          .about-map__title { font-size: 1.25rem; }
        }
      `}</style>

      <div className="about-page">
        <section className="about-hero">
          <div className="about-hero__bg">
            <div className="about-hero__blob about-hero__blob--1" />
            <div className="about-hero__blob about-hero__blob--2" />
          </div>
          <div className="about-hero__content">
            <div className="about-hero__label">Get to Know Us</div>
            <h1 className="about-hero__title">About <span>Pawsitive</span></h1>
            <p className="about-hero__subtitle">Refined stays, professional care, and happy tails in the heart of Makati City.</p>
          </div>
        </section>

        <main className="about-content">
          <div className="about-tagline-card reveal" ref={addToRefs}>
            <p className="about-tagline">Where Every Paw is <span>Family</span>.</p>
            <p className="about-intro">
              Located in the heart of Makati, Pawsitive is a boutique pet hotel and wellness hub designed for the modern pet parent. We believe that pet care should be more than just a service — it should be a refined experience. From boutique-style stays to professional clinical care, we provide a sanctuary where safety, comfort, and style meet.
            </p>
          </div>

          <div className="about-sections">
            <div className="about-card reveal reveal-delay-1" ref={addToRefs}>
              <div className="about-card__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
                  <path d="M12 7v5l3 3" />
                </svg>
              </div>
              <h2 className="about-card__title">Our Philosophy</h2>
              <p className="about-card__text">
                At Pawsitive, we understand that your pets are your "pawbabies." That's why we've moved away from the traditional kennel model, opting instead for a structured, calm, and sophisticated environment. Whether your pet is here for a weekend getaway in our hotel or a foundational session at our Academy, they receive personalized attention from handlers who truly care.
              </p>
            </div>

            <div className="about-card reveal reveal-delay-2" ref={addToRefs}>
              <div className="about-card__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h2 className="about-card__title">Connect With Us</h2>
              <p className="about-card__text">
                Experience the Pawsitive difference. Whether you need a ride to the clinic or a luxury stay for your furry friend, we are here to help.
              </p>
              <div className="about-contact__list">
                <div className="about-contact__item">
                  <svg className="about-contact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span><span className="about-contact__label">Location:</span> 3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati, Philippines, 1200</span>
                </div>
                <div className="about-contact__item">
                  <svg className="about-contact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span><span className="about-contact__label">Phone:</span> 0956 274 8619</span>
                </div>
                <div className="about-contact__item">
                  <svg className="about-contact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span><span className="about-contact__label">Email:</span> pawsitivemakati@gmail.com</span>
                </div>
                <div className="about-contact__item">
                  <svg className="about-contact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
                  </svg>
                  <span><span className="about-contact__label">Socials:</span> @pawsitivemakati</span>
                </div>
              </div>
            </div>
          </div>

          <section className="about-team reveal" ref={(el) => {
            teamSectionRef.current = el
            addToRefs(el)
          }}>
            <div className="about-team__card">
              <div className="about-team__header">
                <div className="about-team__brand">
                  <svg className="about-team__brand-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C9 2 7 4 7 6c0 2 2 3 2 3s-1 1-1 2c0 1 1 2 1 2s-.5 1-1 1.5c-.5.5-1 1-1 1.5 0 1 1 1.5 2 1.5.5 0 1-.5 1.5-1 .5-.5 1-1 1-1s.5.5 1 1c.5.5 1 1 1.5 1 1 0 2-.5 2-1.5 0-.5-.5-1-1-1.5-.5-.5-1-1-1-1.5 0 0 1-1 1-2 0-1-1-2-1-2s2-1 2-3c0-2-2-4-5-4z" />
                  </svg>
                  PAWSITIVE
                </div>
                <h2 className="about-team__title">Meet Our Staff</h2>
                <p className="about-team__subtitle">
                  A dedicated team of pet lovers committed to making every visit safe, comfortable, and memorable.
                </p>
              </div>
              <div className="about-team__body">
                <div className="about-team__roles">
                  <div className="about-team__role">
                    <div className="about-team__role-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div className="about-team__role-content">
                      <div className="about-team__role-name">Consultant</div>
                      <p className="about-team__role-desc">Provides expert guidance and personalized care recommendations for your pet.</p>
                      <div className="about-team__role-tags">
                        <span className="about-team__role-tag">reliable</span>
                        <span className="about-team__role-tag">gentle</span>
                        <span className="about-team__role-tag">dependable</span>
                      </div>
                    </div>
                  </div>
                  <div className="about-team__role">
                    <div className="about-team__role-icon">
                      <ConciergeBell size={28} strokeWidth={1.5} />
                    </div>
                    <div className="about-team__role-content">
                      <div className="about-team__role-name">Concierge</div>
                      <p className="about-team__role-desc">Ensures a smooth, welcoming experience from booking to checkout.</p>
                      <div className="about-team__role-tags">
                        <span className="about-team__role-tag">approachable</span>
                        <span className="about-team__role-tag">efficient</span>
                        <span className="about-team__role-tag">proactive</span>
                      </div>
                    </div>
                  </div>
                  <div className="about-team__role">
                    <div className="about-team__role-icon">
                      <Scissors size={24} strokeWidth={1.8} />
                    </div>
                    <div className="about-team__role-content">
                      <div className="about-team__role-name">Groomer</div>
                      <p className="about-team__role-desc">Delivers professional grooming with a gentle, detail-oriented touch.</p>
                      <div className="about-team__role-tags">
                        <span className="about-team__role-tag">skilled</span>
                        <span className="about-team__role-tag">patient</span>
                        <span className="about-team__role-tag">meticulous</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="about-team__visual">
                  <img src="/staff2.png" alt="Pawsitive team at work" className="about-team__image" />
                </div>
              </div>
            </div>
          </section>

          <section className="about-faq reveal" ref={(el) => { addToRefs(el); faqSectionRef.current = el }}>
            <h2 className="about-faq__title" ref={faqTitleRef}>FAQ — General Questions</h2>
            <div className="about-faq__list">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`about-faq__item ${openFaq === idx ? 'about-faq__item--open' : ''}`}
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <div className="about-faq__header">
                    <span className="about-faq__question">{faq.question}</span>
                    <svg
                      className="about-faq__arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                  <div className="about-faq__body">
                    <div className="about-faq__answer">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="about-map reveal" ref={(el) => { addToRefs(el); mapSectionRef.current = el }}>
            <div className="about-map__header">
              <h2 className="about-map__title" ref={mapTitleRef}>Check us in Google Maps</h2>
              <p className="about-map__subtitle">3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati</p>
            </div>
            <iframe
              className="about-map__frame"
              src="https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed"
              title="Pawsitive Makati City Location"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="about-map__footer">
              <a
                className="about-map__link"
                href="https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Open in Google Maps
              </a>
            </div>
          </section>

          <div className="about-footer">
            <p className="about-footer__text">Refined Stays. Professional Care. Happy Tails.</p>
          </div>
        </main>
      </div>
    </>
  )
}

export default AboutUsPage
