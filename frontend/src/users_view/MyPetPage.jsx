import { useState, useEffect, useRef } from 'react'

const DOG_BREEDS = [
  'Akita', 'American Shorthair', 'Australian Shepherd', 'Abyssinian',
  'Beagle', 'Bichon Frise', 'Birman', 'Bombay', 'Border Collie', 'Boxer', 'Brittany Spaniel', 'Bulldog', 'Burmese',
  'Chihuahua', 'Chow Chow', 'Cocker Spaniel', 'Cornish Rex', 'Corgi',
  'Dachshund', 'Dalmatian', 'Devon Rex', 'Doberman Pinscher',
  'Egyptian Mau', 'Exotic Shorthair',
  'German Shepherd', 'Golden Retriever', 'Great Dane', 'Greyhound',
  'Husky',
  'Jack Russell Terrier',
  'Korat',
  'Lhasa Apso', 'LaPerm', 'Labrador Retriever',
  'Maltese', 'Mastiff', 'Maine Coon', 'Miniature Pinscher',
  'Newfoundland',
  'Ocicat',
  'Papillon', 'Peterbald', 'Pitbull', 'Pomeranian', 'Poodle', 'Pug',
  'Ragdoll', 'Ragamuffin', 'Rottweiler', 'Russian Blue',
  'Saint Bernard', 'Samoyed', 'Savannah', 'Schnauzer', 'Scottish Fold', 'Selkirk Rex', 'Shar Pei', 'Shiba Inu', 'Shih Tzu', 'Siberian', 'Siamese', 'Singapura', 'Sphynx',
  'Tonkinese', 'Turkish Angora', 'Turkish Van',
  'Yorkshire Terrier'
].sort()

const CAT_BREEDS = [
  'Abyssinian', 'American Shorthair', 'Ocicat',
  'Balinese', 'Bengal', 'Birman', 'Bombay', 'British Shorthair', 'Burmese',
  'Cornish Rex', 'Cymric',
  'Devon Rex',
  'Egyptian Mau', 'Exotic Shorthair',
  'Javanese',
  'Korat',
  'LaPerm', 'Lhasa Apso',
  'Maine Coon', 'Manx',
  'Norwegian Forest Cat',
  'Persian', 'Peterbald',
  'Ragamuffin', 'Ragdoll', 'Russian Blue',
  'Savannah', 'Scottish Fold', 'Selkirk Rex', 'Shar Pei', 'Shiba Inu', 'Shih Tzu', 'Siberian', 'Siamese', 'Singapura', 'Sphynx',
  'Tonkinese', 'Turkish Angora', 'Turkish Van',
  'Ragdoll'
].sort()

const MyPetPage = ({ pets = [], onAddPet, onViewPet, onBack }) => {
  const [selectedPet, setSelectedPet] = useState(null)
  const [showPetTypeModal, setShowPetTypeModal] = useState(false)
  const [selectedPetType, setSelectedPetType] = useState(null)
  const [showPetForm, setShowPetForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    id: '',
    birthdate: '',
    age: '',
    sex: '',
    weight: '',
    vaccinationRecords: '',
    dietaryRestrictions: '',
    allergies: '',
    medications: '',
    temperament: '',
    triggers: '',
    socialPreference: '',
    compatibility: '',
    room: '',
    kennelNo: '',
    ownerName: '',
    contactNo: ''
  })

  const healthColor = (score) => {
    if (score >= 80) return '#2a9d8f'
    if (score >= 50) return '#e9c46a'
    return '#e76f51'
  }

  const handleAddPetClick = () => {
    setShowPetTypeModal(true)
  }

  const handleSelectPetType = (type) => {
    setSelectedPetType(type)
    setShowPetTypeModal(false)
    setShowPetForm(true)
    setFormData({ ...formData, type })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSavePet = () => {
    const requiredFields = ['name', 'breed', 'id', 'birthdate', 'age', 'sex', 'weight', 'vaccinationRecords', 'dietaryRestrictions', 'allergies', 'medications', 'temperament', 'triggers', 'socialPreference', 'compatibility', 'ownerName', 'contactNo']
    const missingFields = requiredFields.filter(field => !formData[field])
    
    if (missingFields.length > 0) {
      alert('Please fill in all required fields')
      return
    }
    
    if (onAddPet) {
      onAddPet({
        ...formData,
        type: selectedPetType
      })
    }
    setShowPetForm(false)
    setSelectedPetType(null)
    setFormData({
      name: '',
      breed: '',
      id: '',
      birthdate: '',
      age: '',
      sex: '',
      weight: '',
      vaccinationRecords: '',
      dietaryRestrictions: '',
      allergies: '',
      medications: '',
      temperament: '',
      triggers: '',
      socialPreference: '',
      compatibility: '',
      room: '',
      kennelNo: '',
      ownerName: '',
      contactNo: ''
    })
  }

  const handleCloseForm = () => {
    setShowPetForm(false)
    setSelectedPetType(null)
  }

  const petEmoji = (type) => {
    const t = (type || '').toLowerCase()
    if (t.includes('cat')) return '🐱'
    if (t.includes('bird')) return '🐦'
    if (t.includes('rabbit') || t.includes('bunny')) return '🐰'
    if (t.includes('hamster') || t.includes('rodent')) return '🐹'
    if (t.includes('fish')) return '🐠'
    return '🐶'
  }

  const displayPets = pets
  const isEmpty = pets.length === 0

  const revealRefs = useRef([])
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

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .mypet-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .mypet-hero {
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5.5rem;
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        .mypet-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .mypet-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .mypet-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .mypet-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .mypet-hero__content {
          position: relative;
          z-index: 1;
          animation: fadeInUp 0.8s ease-out;
        }

        .mypet-hero__back {
          position: absolute;
          top: 1.25rem;
          left: 1.5rem;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          z-index: 2;
        }

        .mypet-hero__back:hover {
          background: rgba(255,255,255,0.25);
          transform: translateX(-3px);
        }

        .mypet-hero__label {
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

        .mypet-hero__title {
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.5px;
        }

        .mypet-hero__title span { color: var(--gold); }

        .mypet-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          max-width: 450px;
          margin: 0 auto;
          line-height: 1.5;
        }

        /* Wave */
        .mypet-wave {
          display: block;
          width: 100%;
          height: 50px;
          background: var(--cream);
          position: relative;
          margin-top: -1px;
        }

        .mypet-wave svg {
          position: absolute;
          top: -49px;
          left: 0;
          width: 100%;
          height: 50px;
        }

        /* Content */
        .mypet-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem 2rem 4rem;
        }

        /* Section Header */
        .mypet-section__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .mypet-section__title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--teal);
        }

        .mypet-add-btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.55rem 1.25rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .mypet-add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.4);
        }

        /* Pet Grid */
        .mypet-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .pet-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          position: relative;
        }

        .pet-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .pet-card__banner {
          height: 90px;
          position: relative;
        }

        .pet-card__banner-bg {
          position: absolute;
          inset: 0;
          opacity: 0.9;
        }

        .pet-card__avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid var(--white);
          position: absolute;
          bottom: -36px;
          left: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          box-shadow: var(--shadow-sm);
        }

        .pet-card__body {
          padding: 2.75rem 1.25rem 1.25rem;
        }

        .pet-card__name {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.15rem;
        }

        .pet-card__meta {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 0.75rem;
        }

        .pet-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }

        .pet-card__tag {
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          background: rgba(11,60,63,0.06);
          color: var(--teal);
        }

        .pet-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 0.75rem;
        }

        .pet-card__appt {
          font-size: 0.8rem;
          color: var(--text-light);
        }

        .pet-card__appt strong {
          color: var(--teal);
        }

        .pet-card__health {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .pet-card__health-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        /* Add Pet Card */
        .add-pet-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          border: 2px dashed rgba(0,0,0,0.12);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 2rem;
          min-height: 260px;
          cursor: pointer;
          transition: all 0.4s;
        }

        .add-pet-card:hover {
          border-color: var(--gold);
          background: rgba(201,169,110,0.04);
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .add-pet-card__icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          transition: all 0.3s;
        }

        .add-pet-card:hover .add-pet-card__icon {
          background: var(--gold);
          color: var(--white);
        }

        .add-pet-card__text {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text);
        }

        .add-pet-card__sub {
          font-size: 0.8rem;
          color: var(--text-light);
          text-align: center;
        }

        /* Empty State */
        .mypet-empty {
          text-align: center;
          padding: 3rem 1.5rem;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          max-width: 480px;
          margin: 0 auto;
        }

        .mypet-empty__art {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .mypet-empty__title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .mypet-empty__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .mypet-empty__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .mypet-empty__btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.4);
        }

        @media (max-width: 900px) {
          .mypet-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .mypet-grid { grid-template-columns: 1fr; }
          .mypet-hero { padding: 3rem 1.25rem 4rem; }
          .mypet-hero__title { font-size: 2rem; }
          .mypet-content { padding: 1.5rem 1.25rem 3rem; }
        }

        /* Modal Overlay */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Pet Type Selection Modal */
        .pet-type-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 500px;
          width: 90%;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .pet-type-modal__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .pet-type-modal__options {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .pet-type-option {
          flex: 1;
          padding: 1.5rem;
          border: 2px solid #e0e0e0;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.3s;
          text-align: center;
          background: var(--white);
        }

        .pet-type-option:hover {
          border-color: var(--gold);
          background: rgba(201, 169, 110, 0.05);
        }

        .pet-type-option__emoji {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .pet-type-option__label {
          font-weight: 600;
          color: var(--text);
        }

        .pet-type-modal__actions {
          display: flex;
          gap: 1rem;
        }

        .modal-btn {
          flex: 1;
          padding: 0.75rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
        }

        .modal-btn--primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .modal-btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201, 169, 110, 0.4);
        }

        .modal-btn--secondary {
          background: #f0f0f0;
          color: var(--text);
        }

        .modal-btn--secondary:hover {
          background: #e0e0e0;
        }

        /* Pet Form Modal */
        .pet-form-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .pet-form-modal__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .pet-form-modal__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal);
        }

        .pet-form-modal__close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #ccc;
        }

        .pet-form-modal__close:hover {
          color: var(--text);
        }

        .form-section {
          margin-bottom: 1.5rem;
        }

        .form-section__title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 1rem;
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .form-section__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-section__content--full {
          grid-template-columns: 1fr;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 0.4rem;
        }

        .form-group__input,
        .form-group__select {
          padding: 0.6rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text);
          background-color: #fff;
          transition: all 0.2s ease;
        }

        .form-group__select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b3c3f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }

        .form-group__input:focus,
        .form-group__select:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }

        .pet-form-modal__actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e0e0e0;
        }

        .pet-form-modal__action-btn {
          flex: 1;
          padding: 0.8rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
        }

        .pet-form-modal__action-btn--save {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .pet-form-modal__action-btn--save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201, 169, 110, 0.4);
        }

        .pet-form-modal__action-btn--cancel {
          background: #f0f0f0;
          color: var(--text);
        }

        .pet-form-modal__action-btn--cancel:hover {
          background: #e0e0e0;
        }
      `}</style>

      <div className="mypet-page">
        <div className="mypet-hero">
          <div className="mypet-hero__bg">
            <div className="mypet-hero__blob mypet-hero__blob--1" />
            <div className="mypet-hero__blob mypet-hero__blob--2" />
          </div>
          {onBack && (
            <button className="mypet-hero__back" onClick={onBack}>← Back</button>
          )}
          <div className="mypet-hero__content">
            <div className="mypet-hero__label">Your Companions</div>
            <h1 className="mypet-hero__title">My Pets <span>🐾</span></h1>
            <p className="mypet-hero__subtitle">
              {isEmpty ? 'Your furry family starts here. Add your first pet!' : 'Keep track of your companions, appointments, and health.'}
            </p>
          </div>
        </div>

        <div className="mypet-wave">
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none">
            <path fill="#faf8f5" d="M0,30 C360,60 720,10 1080,35 C1260,48 1380,45 1440,35 L1440,50 L0,50 Z" />
          </svg>
        </div>

        <div className="mypet-content">
          {isEmpty ? (
            <div className="mypet-empty reveal" ref={addToRefs}>
              <div className="mypet-empty__art">🐕🐈</div>
              <h2 className="mypet-empty__title">No pets yet</h2>
              <p className="mypet-empty__text">
                Add your pet to keep track of their health, appointments, and services all in one place.
              </p>
              <button className="mypet-empty__btn" onClick={handleAddPetClick}>Add Your First Pet</button>
            </div>
          ) : (
            <>
              <div className="mypet-section__header">
                <h2 className="mypet-section__title">Your Companions</h2>
                <button className="mypet-add-btn" onClick={handleAddPetClick}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Add Pet
                </button>
              </div>

              <div className="mypet-grid">
                {displayPets.map((pet) => (
                  <div key={pet.id} className="pet-card reveal" ref={addToRefs} onClick={() => onViewPet(pet)}>
                    <div className="pet-card__banner">
                      <div className="pet-card__banner-bg" style={{ background: `linear-gradient(135deg, ${pet.color || '#0b3c3f'}, ${pet.color ? adjustColor(pet.color, -20) : '#164f52'})` }} />
                      <div className="pet-card__avatar">{petEmoji(pet.type)}</div>
                    </div>
                    <div className="pet-card__body">
                      <div className="pet-card__name">{pet.name}</div>
                      <div className="pet-card__meta">{pet.breed} • {pet.age} • {pet.weight}</div>
                      <div className="pet-card__tags">
                        {(pet.tags || []).map((tag) => (
                          <span key={tag} className="pet-card__tag">{tag}</span>
                        ))}
                      </div>
                      <div className="pet-card__footer">
                        <div className="pet-card__appt">
                          Next: <strong>{pet.nextAppt || '—'}</strong>
                        </div>
                        <div className="pet-card__health">
                          <div className="pet-card__health-dot" style={{ background: healthColor(pet.health || 0) }} />
                          {pet.health || 0}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="add-pet-card" onClick={handleAddPetClick}>
                  <div className="add-pet-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                  <span className="add-pet-card__text">Add Pet</span>
                  <span className="add-pet-card__sub">Register a new companion</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {showPetTypeModal && (
        <div className="modal-overlay" onClick={() => setShowPetTypeModal(false)}>
          <div className="pet-type-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="pet-type-modal__title">What type of pet are you adding?</h2>
            <div className="pet-type-modal__options">
              <div className="pet-type-option" onClick={() => handleSelectPetType('Dog')}>
                <span className="pet-type-option__emoji">🐕</span>
                <span className="pet-type-option__label">Dog</span>
              </div>
              <div className="pet-type-option" onClick={() => handleSelectPetType('Cat')}>
                <span className="pet-type-option__emoji">🐱</span>
                <span className="pet-type-option__label">Cat</span>
              </div>
            </div>
            <div className="pet-type-modal__actions">
              <button className="modal-btn modal-btn--secondary" onClick={() => setShowPetTypeModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showPetForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <div className="pet-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pet-form-modal__header">
              <h2 className="pet-form-modal__title">Add {selectedPetType}</h2>
              <button className="pet-form-modal__close" onClick={handleCloseForm}>✕</button>
            </div>

            {/* Physical & Health Records */}
            <div className="form-section">
              <label className="form-section__title">Physical & Health Records</label>
              <div className="form-section__content">
                <div className="form-group">
                  <label className="form-group__label">Pet Name <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="e.g., Bella"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Breed <span style={{ color: 'red' }}>*</span></label>
                  <select
                    className="form-group__select"
                    name="breed"
                    value={formData.breed}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="">-- Select a Breed --</option>
                    {(selectedPetType === 'Dog' ? DOG_BREEDS : CAT_BREEDS).map((breed) => (
                      <option key={breed} value={breed}>
                        {breed}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-group__label">ID <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="id"
                    value={formData.id}
                    onChange={handleFormChange}
                    placeholder="e.g., 0012-2823"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Birthdate <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="date"
                    className="form-group__input"
                    name="birthdate"
                    value={formData.birthdate}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Age <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="age"
                    value={formData.age}
                    onChange={handleFormChange}
                    placeholder="e.g., 4 months"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Sex <span style={{ color: 'red' }}>*</span></label>
                  <select className="form-group__select" name="sex" value={formData.sex} onChange={handleFormChange} required>
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-group__label">Weight <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="weight"
                    value={formData.weight}
                    onChange={handleFormChange}
                    placeholder="e.g., 8 lbs"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Vaccination Records <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="vaccinationRecords"
                    value={formData.vaccinationRecords}
                    onChange={handleFormChange}
                    placeholder="e.g., None"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Dietary Restrictions <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="dietaryRestrictions"
                    value={formData.dietaryRestrictions}
                    onChange={handleFormChange}
                    placeholder="e.g., None"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Allergies <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleFormChange}
                    placeholder="e.g., None"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Medications <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="medications"
                    value={formData.medications}
                    onChange={handleFormChange}
                    placeholder="e.g., Vitamins"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Behavioral & Conflict-Aware */}
            <div className="form-section">
              <label className="form-section__title">Behavioral & Conflict-Aware</label>
              <div className="form-section__content">
                <div className="form-group">
                  <label className="form-group__label">Temperament <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="temperament"
                    value={formData.temperament}
                    onChange={handleFormChange}
                    placeholder="e.g., Amicous"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Triggers <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="triggers"
                    value={formData.triggers}
                    onChange={handleFormChange}
                    placeholder="e.g., Loud Noise"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Social Preference <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="socialPreference"
                    value={formData.socialPreference}
                    onChange={handleFormChange}
                    placeholder="e.g., Solo"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Compatibility <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="compatibility"
                    value={formData.compatibility}
                    onChange={handleFormChange}
                    placeholder="e.g., Dogs"
                    required
                  />
                </div>
              </div>
            </div>



            {/* Contact Details */}
            <div className="form-section">
              <label className="form-section__title">Contact Details</label>
              <div className="form-section__content">
                <div className="form-group">
                  <label className="form-group__label">Owner's Name <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleFormChange}
                    placeholder="e.g., Paolo De Jesus"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-group__label">Contact No. <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="tel"
                    className="form-group__input"
                    name="contactNo"
                    value={formData.contactNo}
                    onChange={handleFormChange}
                    placeholder="e.g., 09123456789"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="pet-form-modal__actions">
              <button className="pet-form-modal__action-btn pet-form-modal__action-btn--save" onClick={handleSavePet}>Save</button>
              <button className="pet-form-modal__action-btn pet-form-modal__action-btn--cancel" onClick={handleCloseForm}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, (num >> 16) + amount))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount))
  const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

export default MyPetPage
