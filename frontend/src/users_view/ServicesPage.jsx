import { useEffect, useRef } from 'react'

const ServicesPage = ({ onSwitchToLanding, onGoToService, isAuthenticated, onBookService }) => {
  const services = [
    {
      key: 'pawtel',
      title: 'Pet Hotel',
      desc: 'A cozy home away from home with premium boarding and 24/7 staff monitoring.',
      img: '/pethotel.png',
    },
    {
      key: 'daycare',
      title: 'Pet Daycare',
      desc: 'A fun, safe, and supervised daytime environment for your pet to play and socialize.',
      img: '/petdaycare.png',
    },
    {
      key: 'pawlor',
      title: 'Pet Grooming',
      desc: 'Professional grooming to keep your pets looking and feeling their best.',
      img: '/petgrooming.png',
    },
    {
      key: 'pawcademy',
      title: 'Pet Training',
      desc: 'Expert trainers using positive reinforcement for lasting good behavior.',
      img: '/pettraining.png',
    },
    {
      key: 'vet',
      title: 'Vet Consultation',
      desc: 'Licensed veterinarians providing compassionate, expert medical care.',
      img: '/vetconsultation.png',
    },
    {
      key: 'pawvide',
      title: 'Pet Essentials',
      desc: 'High-quality food, toys, and supplies curated for your pet\'s needs.',
      img: '/essentials.png',
    },
  ]

  // Scroll reveal observer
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

  const handleServiceClick = (serviceKey) => {
    if (serviceKey === 'pawvide') {
      // Redirect essentials to shop page - would require onGoToService prop
      if (onGoToService) {
        onGoToService('shop')
      }
    } else if (serviceKey === 'daycare') {
      if (onGoToService) {
        onGoToService('pawtect')
      }
    } else if (onGoToService) {
      onGoToService(serviceKey)
    }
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
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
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

        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .services-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .services-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 5rem 2rem 6rem;
          text-align: center;
          overflow: hidden;
        }

        .services-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .services-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .services-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .services-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .services-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .services-hero__label {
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

        .services-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .services-hero__title span {
          color: var(--gold);
        }

        .services-hero__subtitle {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          max-width: 500px;
          margin: 0 auto;
        }

        /* ========== SERVICES GRID ========== */
        .services-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .service-card__image-wrap {
          width: 100%;
          aspect-ratio: 4 / 3;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .service-card:hover .service-card__image {
          transform: scale(1.08);
        }

        .service-card__body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .service-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .service-card__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 1rem;
        }

        .service-card__footer {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--gold);
          margin-top: auto;
        }

        .service-card__footer svg {
          transition: transform 0.3s;
        }

        .service-card:hover .service-card__footer svg {
          transform: translateX(5px);
        }

        /* ========== CTA ========== */
        .services-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          text-align: center;
          padding: 4rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .services-cta::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .services-cta__content {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }

        .services-cta__title {
          font-size: 2.2rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .services-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.75rem;
          line-height: 1.6;
        }

        .services-cta__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.9rem 2.5rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .services-cta__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1100px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .services-hero {
            padding: 4rem 1.5rem 5rem;
          }

          .services-hero__title {
            font-size: 2.4rem;
          }

          .services-content {
            padding: 3rem 1.5rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .services-cta {
            padding: 3rem 1.5rem;
          }

          .services-cta__title {
            font-size: 1.8rem;
          }
        }
      `}</style>

      <div className="services-page">
        {/* ========== HERO ========== */}
        <section className="services-hero">
          <div className="services-hero__bg">
            <div className="services-hero__blob services-hero__blob--1" />
            <div className="services-hero__blob services-hero__blob--2" />
          </div>
          <div className="services-hero__content">
            <div className="services-hero__label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Premium Pet Care
            </div>
            <h1 className="services-hero__title">
              Our <span>Services</span>
            </h1>
            <p className="services-hero__subtitle">
              Everything your furry friend needs under one roof — delivered with expertise, compassion, and genuine love.
            </p>
          </div>
        </section>

        {/* ========== SERVICES GRID ========== */}
        <main className="services-content">
          <div className="services-grid">
            {services.map((svc, idx) => (
              <div key={svc.key} className={`service-card reveal reveal-delay-${(idx % 3) + 1}`} ref={addToRefs} onClick={() => handleServiceClick(svc.key)} style={{ cursor: 'pointer' }}>
                <div className="service-card__image-wrap">
                  <img src={svc.img} alt={svc.title} className="service-card__image" onError={(e) => { e.target.style.display = 'none' }} />
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{svc.title}</h3>
                  <p className="service-card__text">{svc.desc}</p>
                  <div className="service-card__footer">
                    <span>Book now</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* ========== CTA ========== */}
        <section className="services-cta">
          <div className="services-cta__content">
            <h2 className="services-cta__title">Not sure which service?</h2>
            <p className="services-cta__text">Our team is happy to help you find the perfect care plan for your beloved companion.</p>
            <button className="services-cta__btn" data-require-auth="true">
              Book a Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </section>
      </div>
    </>
  )
}

export default ServicesPage
