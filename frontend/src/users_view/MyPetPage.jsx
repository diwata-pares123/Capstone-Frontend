import { useState, useEffect, useRef } from 'react'
import { Bird, Cat, Dog, PawPrint } from 'lucide-react'
import { PetIcon, getPetColor, formatPetAge } from '../utils/petIcons.jsx'
import { registerPet, generateQrCode } from '../services/qrTrackingService.js'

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

const MyPetPage = ({ token, pets = [], onAddPet, onViewPet, onBack }) => {
  const [selectedPet, setSelectedPet] = useState(null)
  const [showPetTypeModal, setShowPetTypeModal] = useState(false)
  const [selectedPetType, setSelectedPetType] = useState(null)
  const [showPetForm, setShowPetForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    birthdate: '',
    age: '',
    sex: '',
    weight: '',
    vaccinationRecords: '',
    dietaryRestrictions: '',
    allergies: '',
    medications: '',
    disability: '',
    image: '',
    qrCode: '',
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

  const handleContactNoChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 11)
    setFormData({ ...formData, contactNo: value })
  }

  const handleFileChange = (e) => {
    const { name, files } = e.target
    if (files && files[0]) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData((prev) => ({ ...prev, [name]: event.target.result }))
      }
      reader.readAsDataURL(files[0])
    }
  }

  const handleSavePet = async () => {
    const requiredFields = ['name', 'breed', 'birthdate', 'age', 'sex', 'weight', 'vaccinationRecords', 'dietaryRestrictions', 'allergies', 'medications', 'disability', 'temperament', 'triggers', 'socialPreference', 'compatibility', 'ownerName', 'contactNo']
    const missingFields = requiredFields.filter(field => !formData[field])

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }

    if (!/^\d{11}$/.test(formData.contactNo)) {
      alert('Contact number must be exactly 11 digits')
      return
    }

    const now = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
    const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
    const randPart = Math.random().toString(36).substr(2, 4).toUpperCase()
    const petId = `PET-${datePart}-${timePart}-${randPart}`
    let qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`Pet ID: ${petId} | Name: ${formData.name}`)}`

    if (token) {
      try {
        const petPayload = {
          token,
          name: formData.name,
          breed: formData.breed,
          species: selectedPetType,
          age: parseInt(formData.age, 10) || 0,
          weight: parseFloat(formData.weight) || 0,
          sex: formData.sex,
          vaccination_status: formData.vaccinationRecords,
          allergies: formData.allergies,
          medications: formData.medications,
          dietary_restrictions: formData.dietaryRestrictions,
          temperament: formData.temperament,
          social_preference: formData.socialPreference,
        }
        console.log('PET PAYLOAD:', JSON.stringify(petPayload))
        const registerResponse = await registerPet(petPayload)
        if (registerResponse?.success) {
          const petBackendId = registerResponse.pet_id || petId
          const qrResponse = await generateQrCode({ token, pet_id: petBackendId })
          if (qrResponse?.success && qrResponse.qr_url) {
            qrCodeUrl = qrResponse.qr_url
          }
        }
      } catch (err) {
        // Fall back to locally generated QR
      }
    }

    if (onAddPet) {
      onAddPet({
        ...formData,
        id: petId,
        qrCode: qrCodeUrl,
        type: selectedPetType
      })
    }
    setShowPetForm(false)
    setSelectedPetType(null)
    setFormData({
      name: '',
      breed: '',
      birthdate: '',
      age: '',
      sex: '',
      weight: '',
      vaccinationRecords: '',
      dietaryRestrictions: '',
      allergies: '',
      medications: '',
      disability: '',
      image: '',
      qrCode: '',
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

  const displayPets = pets
  const isEmpty = pets.length === 0

  const revealObserver = useRef(null)
  const revealRefs = useRef([])
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    revealRefs.current.forEach((el) => el && revealObserver.current.observe(el))
    return () => {
      revealObserver.current?.disconnect()
      revealObserver.current = null
    }
  }, [])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
      if (revealObserver.current) revealObserver.current.observe(el)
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
          font-family: 'Poppins', sans-serif;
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
          display: flex;
          flex-direction: column;
          gap: 1rem;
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
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          gap: 1.5rem;
        }

        .pet-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
          border-color: rgba(201,169,110,0.15);
        }

        .pet-card__image {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--cream), #f0ece4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          flex-shrink: 0;
          border: 2px solid rgba(11,60,63,0.08);
          overflow: hidden;
        }

        .pet-card__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pet-card__info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .pet-card__name {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text);
          line-height: 1.2;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .pet-card__breed {
          font-size: 0.95rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .pet-card__id {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
        }

        .pet-card__id-label {
          color: var(--text-light);
          font-weight: 400;
        }

        .pet-card__qr {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-sm);
          background: var(--white);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .pet-card__qr img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .pet-card__qr-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: repeating-linear-gradient(
            45deg,
            #f8f8f8,
            #f8f8f8 4px,
            #eeeeee 4px,
            #eeeeee 8px
          );
          color: var(--text-muted);
        }

        .pet-card__qr-placeholder svg {
          width: 32px;
          height: 32px;
          opacity: 0.5;
        }

        /* Add Pet Card */
        .form-section__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-section__content--full {
          grid-template-columns: 1fr;
        }

        @media (max-width: 600px) {
          .form-section__content {
            grid-template-columns: 1fr;
          }
        }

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
          min-height: clamp(180px, 25vh, 260px);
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

        @media (max-width: 600px) {
          .mypet-hero { padding: 3rem 1.25rem 4rem; }
          .mypet-hero__title { font-size: 2rem; }
          .mypet-content { padding: 1.5rem 1.25rem 3rem; }
          .pet-card {
            padding: 1rem;
            gap: 1rem;
          }
          .pet-card__image,
          .pet-card__qr {
            width: 64px;
            height: 64px;
          }
          .pet-card__name {
            font-size: 1.1rem;
          }
          .pet-card__id {
            font-size: 0.9rem;
          }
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
          font-family: 'Poppins', sans-serif;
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
          font-family: 'Poppins', sans-serif;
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

        .pet-form-avatar {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .pet-form-avatar__preview {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: var(--cream);
          border: 2px dashed rgba(11, 60, 63, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          overflow: hidden;
          position: relative;
        }

        .pet-form-avatar__preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pet-form-avatar__input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
          z-index: 2;
        }

        .pet-form-avatar__label {
          margin-top: 0.75rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--teal);
          cursor: pointer;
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
          font-family: 'Poppins', sans-serif;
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
          <div className="mypet-hero__content">
            <div className="mypet-hero__label">Your Companions</div>
            <h1 className="mypet-hero__title">My Pets <span><PawPrint size={48} /></span></h1>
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
              <div className="mypet-empty__art"><Dog size={64} /><Cat size={64} /></div>
              <h2 className="mypet-empty__title">No pets yet</h2>
              <p className="mypet-empty__text">
                Add your pet to keep track of their health, appointments, and services all in one place.
              </p>
              <button className="mypet-empty__btn" onClick={handleAddPetClick} data-require-auth="true">Add Your First Pet</button>
            </div>
          ) : (
            <>
              <div className="mypet-section__header">
                <h2 className="mypet-section__title">Your Companions</h2>
                <button className="mypet-add-btn" onClick={handleAddPetClick} data-require-auth="true">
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
                    <div className="pet-card__image" style={pet.image ? { background: '#ffffff' } : { background: '#f3f4f6', color: '#8a9bb0' }}>
                      {pet.image ? (
                        <img src={pet.image} alt={pet.name} />
                      ) : (
                        <PetIcon type={pet.type} breed={pet.breed} size={40} />
                      )}
                    </div>
                    <div className="pet-card__info">
                      <div className="pet-card__name">{pet.name}</div>
                      <div className="pet-card__breed">Breed: {pet.breed}</div>
                    </div>
                    <div className="pet-card__id">
                      <span className="pet-card__id-label">ID:</span>
                      <span>{pet.id}</span>
                    </div>
                    <div className="pet-card__qr">
                      {pet.qrCode ? (
                        <img src={pet.qrCode} alt="QR Code" />
                      ) : (
                        <div className="pet-card__qr-placeholder">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="14" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div className="add-pet-card" onClick={handleAddPetClick} data-require-auth="true">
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
                <span className="pet-type-option__emoji"><Dog size={40} /></span>
                <span className="pet-type-option__label">Dog</span>
              </div>
              <div className="pet-type-option" onClick={() => handleSelectPetType('Cat')}>
                <span className="pet-type-option__emoji"><Cat size={40} /></span>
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

            <div className="pet-form-avatar">
              <div className="pet-form-avatar__preview">
                {formData.image ? (
                  <img src={formData.image} alt="Pet preview" />
                ) : (
                  <span>{selectedPetType ? (selectedPetType === 'Cat' ? <Cat size={48} /> : <Dog size={48} />) : <PawPrint size={48} />}</span>
                )}
                <input
                  type="file"
                  id="pet-image-input"
                  className="pet-form-avatar__input"
                  name="image"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
              <label htmlFor="pet-image-input" className="pet-form-avatar__label">Upload Profile Picture</label>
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
                  <label className="form-group__label">Weight (kg) <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    className="form-group__input"
                    name="weight"
                    value={formData.weight}
                    onChange={handleFormChange}
                    placeholder="e.g., 8.5"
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
                  <label className="form-group__label">Disability <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    className="form-group__input"
                    name="disability"
                    value={formData.disability}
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
                    onChange={handleContactNoChange}
                    placeholder="e.g., 09123456789"
                    maxLength={11}
                    pattern="\d{11}"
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
