import { useEffect, useRef } from 'react'

const ServicesPage = ({ onSwitchToLanding, onGoToService, isAuthenticated, onBookService }) => {
  const services = [
    {
      key: 'pawlor',
      title: 'Pawlor',
      desc: 'Pet Grooming',
      longDesc: 'Professional grooming services including baths, haircuts, nail trimming, and ear cleaning to keep your pets looking and feeling their best.',
      icon: 'groom',
      img: '/petgrooming.png',
      features: ['Full Spa Treatment', 'Breed-Specific Styling', 'Nail & Ear Care'],
    },
    {
      key: 'pawtel',
      title: 'Pawtel',
      desc: 'Pet Hotel',
      longDesc: 'A cozy home away from home with premium boarding suites, supervised play areas, and 24/7 staff monitoring for your peace of mind.',
      icon: 'hotel',
      img: '/pethotel.png',
      features: ['Private Suites', 'Supervised Playtime', '24/7 Monitoring'],
    },
    {
      key: 'daycare',
      title: 'Pawtect',
      desc: 'Pet Daycare',
      longDesc: 'A fun, safe, and supervised daytime environment where your pet can socialize, play, and relax while you are away.',
      icon: 'daycare',
      img: '/petdaycare.png',
      features: ['Group Play Sessions', 'Supervised Socialization', 'Rest Areas'],
    },
    {
      key: 'pawvide',
      title: 'Pawvide',
      desc: 'Pet Essentials',
      longDesc: 'High-quality food, toys, accessories, and supplies carefully curated to meet every pet\'s unique needs and preferences.',
      icon: 'shop',
      img: '/essentials.png',
      features: ['Premium Food', 'Toys & Accessories', 'Health Supplements'],
    },
    {
      key: 'pawcademy',
      title: 'Pawcademy',
      desc: 'Pet Training',
      longDesc: 'Expert trainers using positive reinforcement techniques to teach obedience, socialization, and fun tricks for lasting good behavior.',
      icon: 'train',
      img: '/pettraining.png',
      features: ['Obedience Training', 'Socialization', 'Trick Classes'],
    },
    {
      key: 'vet',
      title: 'Vet Consultations',
      desc: 'Consultations & Vaccinations',
      longDesc: 'Licensed veterinarians providing compassionate medical care, routine check-ups, vaccinations, and health consultations.',
      icon: 'vet',
      img: '/vetconsultation.png',
      features: ['Routine Check-ups', 'Vaccinations', 'Health Certificates'],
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
      if (isAuthenticated && onBookService) {
        onBookService('daycare')
      } else if (onGoToService) {
        onGoToService('pawtel')
      }
    } else if (onGoToService) {
      onGoToService(serviceKey)
    }
  }

  const getIcon = (name) => {
    switch (name) {
      case 'groom':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="20" y1="4" x2="8.12" y2="15.88" />
            <line x1="14.47" y1="14.48" x2="20" y2="20" />
            <line x1="8.12" y1="8.12" x2="12" y2="12" />
          </svg>
        )
      case 'hotel':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        )
      case 'daycare':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72 1.42-1.42" />
          </svg>
        )
      case 'shop':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        )
      case 'train':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </svg>
        )
      case 'vet':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        )
      default:
        return null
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
          aspect-ratio: 16 / 10;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .service-card__image-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,60,63,0.4), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .service-card:hover .service-card__image-wrap::after {
          opacity: 1;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 0.75rem;
        }

        .service-card:hover .service-card__image {
          transform: scale(1.08);
        }

        .service-card__icon-float {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          background: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          color: var(--gold);
          z-index: 2;
        }

        .service-card__body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .service-card__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.35rem;
        }

        .service-card__desc {
          font-size: 0.9rem;
          color: var(--gold);
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .service-card__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 1rem;
        }

        .service-card__features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .service-feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text);
        }

        .service-feature__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
        }

        .service-card__btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          width: 100%;
        }

        .service-card__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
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
              <div key={svc.key} className={`service-card reveal reveal-delay-${(idx % 3) + 1}`} ref={addToRefs}>
                <div className="service-card__image-wrap">
                  <img src={svc.img} alt={svc.title} className="service-card__image" onError={(e) => { e.target.style.display = 'none' }} />
                  <div className="service-card__icon-float">{getIcon(svc.icon)}</div>
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{svc.title}</h3>
                  <p className="service-card__desc">{svc.desc}</p>
                  <p className="service-card__text">{svc.longDesc}</p>
                  <div className="service-card__features">
                    {svc.features.map((f, i) => (
                      <div key={i} className="service-feature">
                        <span className="service-feature__dot" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <button
                    className="service-card__btn"
                    onClick={() => handleServiceClick(svc.key)}
                  >
                    {isAuthenticated ? 'Book Now' : 'Learn More'}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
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
