import { useState, useMemo, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const categories = [
  'All',
  'Pawvide Fresh Pet Meals',
  'Pawvide Freeze-Dried Treats',
  'Pawvide Pet Food Boosters',
]

export const shopInfo = {
  title: 'Pawvide — Pet Store',
  description: 'Pawsitive specializes in crafting nutritious pet food, bringing goodness to every bowl. You may also find other pet essentials in-store.',
}

export const categoryInfo = {
  'Pawvide Fresh Pet Meals': 'Human-grade, slow-cooked pet meals made with all-natural ingredients. These provide balanced & functional nutrition for pets with different dietary needs.',
  'Pawvide Freeze-Dried Treats': "All-natural, freeze-dried pet treats made with no additives—preserving flavor, texture, and nutrients in every bite.\n\nFrom protein-rich options to functional treats, each variant is designed for healthier snacking, training, and everyday rewards.",
  'Pawvide Pet Food Boosters': "Sprinkle a bit of our special powdered boosters to enhance your pawbaby's nutrition.",
}

export const products = [
  { id: 1, name: "Pawvide Rabbit Pet Food 500g", price: 360.00, originalPrice: 390.00, rating: 5, images: ['/pawvide-rabbit-500g-tub.jpg', '/pawvide-rabbit-500g-bowl.jpg', '/pawvide-rabbit-500g-tub-angled.jpg', '/pawvide-rabbit-benefits.jpg'], badge: 'Sale', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for reducing allergy symptoms and upset stomachs.\n\nRecommended for pawbabies with gastrointestinal issues, high allergen sensitivity, or weight management needs." },
  { id: 2, name: "Pawvide Buffalo Pet Food 500g", price: 390.00, rating: 5, images: ['/pawvide-buffalo-500g-tub.jpg', '/pawvide-buffalo-500g-bowl.jpg', '/pawvide-buffalo-500g-tub-angled.jpg', '/pawvide-buffalo-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for healthier weight-loss.\n\nRecommended for pets that may be sensitive to beef and chicken." },
  { id: 3, name: "Pawvide Salmon Pet Food 500g", price: 390.00, rating: 5, images: ['/pawvide-salmon-500g-tub.jpg', '/pawvide-salmon-500g-bowl.jpg', '/pawvide-salmon-500g-tub-angled.jpg', '/pawvide-salmon-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for reducing inflammations, improving mobility, and supporting overall heart function.\n\nRecommended for pets with heart conditions and joint swelling." },
  { id: 4, name: "Pawvide Chicken Pet Food 500g", price: 280.00, rating: 5, images: ['/pawvide-chicken-500g-tub.jpg', '/pawvide-chicken-500g-bowl.jpg', '/pawvide-chicken-tub-angled.jpg', '/pawvide-chicken-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for improved joint health, immune system, and brain function.\n\nRecommended for pets with sensitive stomachs or that require a protein-rich diet." },
  { id: 5, name: "Pawvide Beef and Pork Pet Food 500g", price: 280.00, rating: 5, images: ['/pawvide-beef-and-pork-500g-tub.jpg', '/pawvide-beef-and-pork-500g-bowl.jpg', '/pawvide-beef-and-pork-500g-tub-angled.jpg', '/pawvide-beef-and-pork-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for stronger muscles, boost immune system, and promote overall vitality.\n\nRecommended for picky eaters who may be allergic to chicken or fish." },
  { id: 6, name: "Pawvide Freeze-Dried Cat Grass Cubes 50g", price: 110.00, rating: 5, images: ['/pawvide-freeze-dried-cat-grass-pouch.jpg', '/pawvide-freeze-dried-cat-grass-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your cat. This fibrous treat supports overall gut health and reduces hairball buildup.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 7, name: "Pawvide Freeze-Dried Salmon Fillet 50g", price: 280.00, rating: 5, images: ['/pawvide-freeze-dried-salmon-fillet-pouch.jpg', '/pawvide-freeze-dried-salmon-fillet.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This treat is rich in Omega-3, which helps reduce inflammation and promote brain function in both younger and senior pets.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 8, name: "Pawvide Freeze-Dried Goat Milk Sticks 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-goat-milk-pouch.jpg', '/pawvide-freeze-dried-goat-milk.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This snack has the benefits of whole milk, without the side effects.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 9, name: "Pawvide Freeze-Dried Duck Liver 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-duck-liver-pouch.jpg', '/pawvide-freeze-dried-duck-liver.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This snack is packed with essential amino acids, iron, and copper, which boosts their health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 10, name: "Pawvide Freeze-Dried Chicken Cubes 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-chicken-cubes-pouch.jpg', '/pawvide-freeze-dried-chicken-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. The crispy-soft texture can also be rehydrated with a bit of water for senior pets.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 11, name: "Pawvide Freeze-Dried Beef Liver 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-beef-liver-pouch.jpg', '/pawvide-freeze-dried-beef-liver-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. It has a natural appetizing aroma + nutrients for supporting muscle, skin, and immune health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 12, name: "Pawvide Wheat Bran Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-wheat-bran-pouch.jpg', '/pawvide-wheat-bran.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps with digestion and gut function.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 13, name: "Pawvide Turmeric Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-turmeric-pouch.jpg', '/pawvide-turmeric.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster is a natural anti-inflammatory that helps maintain joint health and the immune system.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 14, name: "Pawvide Moringa Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-moringa-pouch.jpg', '/pawvide-moringa.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote immune function and overall vitality.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 15, name: "Pawvide Eggshell Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-eggshell-pouch.jpg', '/pawvide-eggshell.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote bone density and joint function.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 16, name: "Pawvide Chia Seeds Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-chia-seeds-pouch.jpg', '/pawvide-chia-seeds.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote mobility and gut health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
]

const StarRating = ({ rating }) => (
  <div className="product-card__stars">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill={i < rating ? '#c9a96e' : 'none'}
        stroke={i < rating ? '#c9a96e' : '#ccc'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
    <span className="product-card__rating-count">({rating}.0)</span>
  </div>
)

const ShopPage = ({ cartItems = [], wishlist = new Set(), onAddToCart, onToggleWishlist, onGoToCart, onRemoveFromCart }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [quantities, setQuantities] = useState({})
  const [photoIndexes, setPhotoIndexes] = useState({})
  const [detailProduct, setDetailProduct] = useState(null)

  const getQuantity = (productId) => quantities[productId] || 1

  const adjustQuantity = (productId, delta) => {
    setQuantities((prev) => {
      const next = Math.max(1, (prev[productId] || 1) + delta)
      return { ...prev, [productId]: next }
    })
  }

  const getPhotoIndex = (productId) => photoIndexes[productId] || 0

  const changePhoto = (e, productId, photoCount, delta) => {
    e.stopPropagation()
    setPhotoIndexes((prev) => {
      const current = prev[productId] || 0
      const next = (current + delta + photoCount) % photoCount
      return { ...prev, [productId]: next }
    })
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setMobileFiltersOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const filteredProducts = useMemo(() => {
    let result = [...products]
    if (activeCategory !== 'All') result = result.filter((p) => p.category === activeCategory)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(q))
    }
    const min = parseFloat(priceMin)
    const max = parseFloat(priceMax)
    if (!isNaN(min)) result = result.filter((p) => p.price >= min)
    if (!isNaN(max)) result = result.filter((p) => p.price <= max)
    return result
  }, [activeCategory, searchQuery, priceMin, priceMax])

  const activeFilters = []
  if (activeCategory !== 'All') activeFilters.push({ type: 'category', label: activeCategory })
  if (searchQuery.trim()) activeFilters.push({ type: 'search', label: `Search: "${searchQuery}"` })
  if (priceMin) activeFilters.push({ type: 'min', label: `Min: ₱${priceMin}` })
  if (priceMax) activeFilters.push({ type: 'max', label: `Max: ₱${priceMax}` })

  const clearAll = () => {
    setActiveCategory('All')
    setSearchQuery('')
    setPriceMin('')
    setPriceMax('')
  }

  const handleAddToCart = (product) => {
    const quantity = getQuantity(product.id)
    if (onAddToCart) onAddToCart({ ...product, quantity })
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }))
    setNotificationMessage('Item added to cart!')
    setShowNotification(true)
    setTimeout(() => {
      setShowNotification(false)
    }, 1500)
  }

  const productsToDisplay = useMemo(() => {
    if (!showWishlist) return filteredProducts
    let result = products.filter((p) => wishlist.has(p.id))
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(q))
    }
    return result
  }, [filteredProducts, showWishlist, wishlist, products, searchQuery])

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
  }, [productsToDisplay])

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

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(100px); }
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
        .reveal-delay-3 { transition-delay: 0.3s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .shop-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .shop-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .shop-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .shop-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .shop-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .shop-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .shop-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .shop-hero__label {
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

        .shop-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .shop-hero__title span { color: var(--gold); }

        .shop-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .shop-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .shop-topbar {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .shop-search-bar {
          display: flex;
          align-items: center;
          flex: 1;
          background: var(--white);
          border-radius: 999px;
          box-shadow: var(--shadow-sm);
          overflow: hidden;
          transition: all 0.3s;
          border: 1.5px solid transparent;
        }

        .shop-search-bar:focus-within {
          box-shadow: var(--shadow-md);
          border-color: var(--gold);
        }

        .shop-search {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          min-width: 0;
        }

        .shop-search__input {
          width: 100%;
          padding: 0.85rem 1rem 0.85rem 2.35rem;
          border: none;
          font-size: 0.95rem;
          font-family: inherit;
          background: transparent;
          color: #333;
          outline: none;
        }

        .shop-search__input::placeholder { color: #bbb; }

        .shop-search__icon {
          position: absolute;
          left: 0.85rem;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          pointer-events: none;
        }

        .shop-mobile-filter-btn {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          flex-shrink: 0;
          background: var(--white);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.75rem 1.25rem;
          font-size: 0.9rem;
          font-family: inherit;
          color: var(--text);
          cursor: pointer;
          min-height: 44px;
          font-weight: 500;
          transition: all 0.3s;
        }

        .shop-mobile-filter-btn:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        .shop-layout {
          display: flex;
          gap: 2rem;
        }

        .shop-sidebar {
          flex: 0 0 240px;
        }

        .shop-sidebar__panel {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .shop-sidebar__section {
          margin-bottom: 1.75rem;
        }

        .shop-sidebar__section:last-child {
          margin-bottom: 0;
        }

        .shop-sidebar__title {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 1rem;
        }

        .shop-sidebar__list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .shop-sidebar__item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.92rem;
          color: var(--text-light);
          cursor: pointer;
          padding: 0.5rem 0;
          transition: all 0.2s;
          line-height: 1.3;
          user-select: none;
          font-weight: 500;
        }

        .shop-sidebar__item:hover {
          color: var(--teal);
        }

        .shop-sidebar__item--active {
          color: var(--teal);
          font-weight: 700;
        }

        .shop-sidebar__radio {
          width: 18px;
          height: 18px;
          border: 2px solid #ddd;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .shop-sidebar__item:hover .shop-sidebar__radio {
          border-color: var(--gold);
        }

        .shop-sidebar__item--active .shop-sidebar__radio {
          border-color: var(--gold);
        }

        .shop-sidebar__radio-inner {
          width: 8px;
          height: 8px;
          background: var(--gold);
          border-radius: 50%;
          transform: scale(0);
          transition: transform 0.2s;
        }

        .shop-sidebar__item--active .shop-sidebar__radio-inner {
          transform: scale(1);
        }

        .shop-sidebar__price-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .shop-sidebar__price-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .shop-sidebar__price-input {
          width: 100%;
          padding: 0.6rem 0.75rem;
          border: 1.5px solid #eee;
          border-radius: 10px;
          font-size: 0.9rem;
          font-family: inherit;
          color: #333;
          outline: none;
          transition: all 0.3s;
          background: var(--white);
        }

        .shop-sidebar__price-input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }

        .shop-sidebar__price-input::placeholder {
          color: #bbb;
        }

        .shop-sidebar__price-dash {
          color: #888;
          font-size: 0.9rem;
        }

        .products-area {
          flex: 1;
          min-width: 0;
        }

        .category-info {
          background: var(--white);
          border: 1px solid rgba(0,0,0,0.04);
          border-radius: var(--radius-lg);
          padding: 1.5rem 1.75rem;
          margin-bottom: 1.5rem;
          box-shadow: var(--shadow-sm);
        }

        .category-info__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .category-info__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          white-space: pre-line;
        }

        .products-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .products-count {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .products-count span {
          color: var(--teal);
          font-weight: 700;
        }

        .active-filters {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--white);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.35rem 0.85rem;
          font-size: 0.8rem;
          color: var(--text-light);
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          font-weight: 500;
        }

        .filter-chip:hover {
          background: #fff0f0;
          border-color: #ff6b6b;
          color: #ff6b6b;
        }

        .filter-chip svg {
          width: 12px;
          height: 12px;
        }

        .filter-chip--clear {
          background: #dc2626;
          border-color: #dc2626;
          color: var(--white);
          font-weight: 600;
        }

        .filter-chip--clear:hover {
          background: #b91c1c;
          border-color: #b91c1c;
          color: var(--white);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .product-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .product-card__image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-card__image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .product-card:hover .product-card__image-wrap img {
          transform: scale(1.08);
        }

        .product-card__photo-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.85);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          opacity: 0;
          transition: all 0.25s ease;
          z-index: 2;
        }

        .product-card__image-wrap:hover .product-card__photo-nav {
          opacity: 1;
        }

        .product-card__photo-nav:hover {
          background: var(--white);
          transform: translateY(-50%) scale(1.1);
        }

        .product-card__photo-nav--prev {
          left: 0.5rem;
        }

        .product-card__photo-nav--next {
          right: 0.5rem;
        }

        .product-card__photo-count {
          position: absolute;
          bottom: 0.6rem;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0,0,0,0.55);
          color: var(--white);
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
          z-index: 2;
          letter-spacing: 0.3px;
        }

        .product-card__placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);
          color: #bbb;
        }

        .product-card__badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: var(--white);
          color: var(--teal);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.7rem;
          border-radius: 8px;
          box-shadow: var(--shadow-sm);
        }

        .product-card__badge--new {
          background: var(--teal);
          color: var(--white);
        }

        .product-card__badge--sale {
          background: #dc2626;
          color: var(--white);
        }

        .product-card__body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .product-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
          line-height: 1.3;
        }

        .product-card__stars {
          display: flex;
          align-items: center;
          gap: 0.15rem;
        }

        .product-card__rating-count {
          font-size: 0.75rem;
          color: #888;
          margin-left: 0.25rem;
        }

        .product-card__price {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }

        .product-card__price--original {
          font-size: 0.85rem;
          font-weight: 500;
          color: #999;
          text-decoration: line-through;
        }

        .product-card__qty {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-top: 0.5rem;
        }

        .product-card__qty-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1.5px solid rgba(0,0,0,0.1);
          background: var(--white);
          color: var(--teal);
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          transition: all 0.2s;
        }

        .product-card__qty-btn:hover:not(:disabled) {
          border-color: var(--teal);
          background: var(--cream);
        }

        .product-card__qty-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .product-card__qty-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text);
          min-width: 1.25rem;
          text-align: center;
        }

        .product-card__actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .product-card__btn {
          flex: 1;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.6rem 1rem;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .product-card__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .product-card__wishlist {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--cream);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          color: #aaa;
          transition: all 0.3s;
          flex-shrink: 0;
        }

        .product-card__wishlist:hover {
          color: #ff6b6b;
          background: #fff0f0;
          transform: scale(1.1);
        }

        .product-card__wishlist--active {
          color: #ff6b6b;
          background: #fff0f0;
        }

        .products-empty {
          text-align: center;
          padding: 5rem 1rem;
          color: var(--text-light);
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .products-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .product-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(6, 29, 30, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1.5rem;
        }

        .product-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          max-width: 860px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          display: flex;
          position: relative;
          box-shadow: var(--shadow-lg);
        }

        .product-modal__close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: var(--cream);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
          transition: all 0.2s;
        }

        .product-modal__close:hover {
          background: rgba(11,60,63,0.1);
        }

        .product-modal__gallery {
          flex: 0 0 45%;
          position: relative;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          aspect-ratio: 1 / 1;
        }

        .product-modal__gallery img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .product-modal__body {
          flex: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          min-width: 0;
        }

        .product-modal__category {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--gold);
        }

        .product-modal__name {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1.3;
        }

        .product-modal__desc {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.7;
          white-space: pre-line;
          margin: 0.25rem 0 0.5rem;
        }

        @media (max-width: 640px) {
          .product-modal {
            flex-direction: column;
            max-height: 95vh;
          }

          .product-modal__gallery {
            flex: none;
            width: 100%;
          }

          .product-modal__body {
            padding: 1.5rem;
          }
        }

        @media (max-width: 1100px) {
          .shop-layout {
            flex-direction: column;
            gap: 1.5rem;
          }

          .shop-sidebar {
            flex: none;
          }

          .shop-sidebar__list {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .shop-sidebar__item {
            white-space: nowrap;
          }

          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .product-card__photo-nav {
            opacity: 1;
          }

          .shop-content {
            padding: 2rem 1.5rem 3rem;
          }

          .shop-topbar {
            flex-wrap: wrap;
            gap: 0.75rem;
          }

          .shop-search-bar {
            min-width: 100%;
          }

          .shop-search-bar {
            border-radius: 999px;
          }

          .shop-mobile-filter-btn {
            display: flex;
          }

          .shop-sidebar {
            display: none;
          }

          .shop-sidebar--open {
            display: block;
            animation: slideDown 0.25s ease;
          }

          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .shop-hero__title {
            font-size: 2.4rem;
          }

          .products-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
          }

          .shop-content {
            padding: 1.5rem 1.25rem 2.5rem;
          }
        }
      `}</style>

      <div className="shop-page">
        <section className="shop-hero">
          <div className="shop-hero__bg">
            <div className="shop-hero__blob shop-hero__blob--1" />
            <div className="shop-hero__blob shop-hero__blob--2" />
          </div>
          <div className="shop-hero__content">
            <div className="shop-hero__label">Premium Essentials</div>
            <h1 className="shop-hero__title">Pet <span>Shop</span></h1>
            <p className="shop-hero__subtitle">High-quality food, treats, and supplies curated for your furry family.</p>
          </div>
        </section>

        <main className="shop-content">
          <div className="shop-topbar">
            <div className="shop-search-bar">
              <div className="shop-search">
                <span className="shop-search__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  className="shop-search__input"
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <button
              className="shop-mobile-filter-btn"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-label="Toggle filters"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              Filters
            </button>
          </div>

          <div className="shop-layout">
            <aside className={`shop-sidebar ${mobileFiltersOpen ? 'shop-sidebar--open' : ''}`}>
              <div className="shop-sidebar__panel">
                <div className="shop-sidebar__section">
                  <h2 className="shop-sidebar__title">Categories</h2>
                <ul className="shop-sidebar__list">
                  {categories.map((cat) => (
                    <li
                      key={cat}
                      className={`shop-sidebar__item ${activeCategory === cat ? 'shop-sidebar__item--active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      <span className="shop-sidebar__radio">
                        <span className="shop-sidebar__radio-inner" />
                      </span>
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shop-sidebar__section">
                <h2 className="shop-sidebar__title">Price Range</h2>
                <div className="shop-sidebar__price-wrap">
                  <div className="shop-sidebar__price-row">
                    <input
                      className="shop-sidebar__price-input"
                      type="text"
                      inputMode="numeric"
                      placeholder="Min"
                      value={priceMin}
                      onChange={(e) => setPriceMin(e.target.value.replace(/[^0-9]/g, ''))}
                    />
                    <span className="shop-sidebar__price-dash">–</span>
                    <input
                      className="shop-sidebar__price-input"
                      type="text"
                      inputMode="numeric"
                      placeholder="Max"
                      value={priceMax}
                      onChange={(e) => setPriceMax(e.target.value.replace(/[^0-9]/g, ''))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>

            <div className="products-area">
              {!showWishlist && (
                <div className="category-info">
                  <h2 className="category-info__title">
                    {activeCategory === 'All' ? shopInfo.title : activeCategory}
                  </h2>
                  <p className="category-info__text">
                    {activeCategory === 'All' ? shopInfo.description : categoryInfo[activeCategory]}
                  </p>
                </div>
              )}
              <div className="products-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <p className="products-count">
                    <span>{productsToDisplay.length}</span>{' '}
                    {showWishlist ? 'item' : 'product'}{productsToDisplay.length !== 1 ? 's' : ''} {showWishlist ? 'in wishlist' : 'found'}
                  </p>
                  <button
                    onClick={() => setShowWishlist(!showWishlist)}
                    style={{
                      background: showWishlist ? 'var(--teal)' : 'var(--white)',
                      color: showWishlist ? 'var(--white)' : 'var(--teal)',
                      border: '1.5px solid var(--teal)',
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      transition: 'all 0.3s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={showWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {showWishlist ? 'Wishlist' : 'View Wishlist'}
                  </button>
                </div>
                {activeFilters.length > 0 && (
                  <div className="active-filters">
                    {activeFilters.map((f, idx) => (
                      <button
                        key={idx}
                        className="filter-chip"
                        onClick={() => {
                          if (f.type === 'category') setActiveCategory('All')
                          if (f.type === 'search') setSearchQuery('')
                          if (f.type === 'min') setPriceMin('')
                          if (f.type === 'max') setPriceMax('')
                        }}
                      >
                        {f.label}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    ))}
                    <button className="filter-chip filter-chip--clear" onClick={clearAll}>
                      Clear All
                    </button>
                  </div>
                )}
              </div>

              {productsToDisplay.length === 0 ? (
                <div className="products-empty">
                  <p className="products-empty__title">No products found</p>
                  <p>Try adjusting your search or filters.</p>
                </div>
              ) : (
                <div className="products-grid">
                  {productsToDisplay.map((product, idx) => {
                    const photos = product.images && product.images.length ? product.images : [product.image]
                    const photoIndex = getPhotoIndex(product.id) % photos.length
                    return (
                    <div
                      key={product.id}
                      className={`product-card reveal reveal-delay-${(idx % 3) + 1}`}
                      ref={addToRefs}
                      onClick={() => setDetailProduct(product)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="product-card__image-wrap">
                        <img
                          src={photos[photoIndex]}
                          alt={product.name}
                          onError={(e) => {
                            e.target.style.display = 'none'
                            const placeholder = e.target.parentElement.querySelector('.product-card__placeholder')
                            if (placeholder) placeholder.style.display = 'flex'
                          }}
                        />
                        <div className="product-card__placeholder" style={{ display: 'none' }}>
                          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        {photos.length > 1 && (
                          <>
                            <button
                              type="button"
                              className="product-card__photo-nav product-card__photo-nav--prev"
                              onClick={(e) => changePhoto(e, product.id, photos.length, -1)}
                              aria-label="Previous photo"
                            >
                              <ChevronLeft size={16} />
                            </button>
                            <button
                              type="button"
                              className="product-card__photo-nav product-card__photo-nav--next"
                              onClick={(e) => changePhoto(e, product.id, photos.length, 1)}
                              aria-label="Next photo"
                            >
                              <ChevronRight size={16} />
                            </button>
                            <span className="product-card__photo-count">{photoIndex + 1} / {photos.length}</span>
                          </>
                        )}
                        {product.badge && (
                          <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase()}`}>
                            {product.badge}
                          </span>
                        )}
                      </div>

                      <div className="product-card__body">
                        <span className="product-card__name">{product.name}</span>
                        <StarRating rating={product.rating} />
                        <span className="product-card__price">
                          {product.originalPrice && product.originalPrice > product.price && (
                            <span className="product-card__price--original">₱{product.originalPrice.toFixed(2)}</span>
                          )}
                          ₱{product.price.toFixed(2)}
                        </span>
                        <div className="product-card__qty">
                          <button
                            type="button"
                            className="product-card__qty-btn"
                            onClick={(e) => { e.stopPropagation(); adjustQuantity(product.id, -1) }}
                            disabled={getQuantity(product.id) <= 1}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="product-card__qty-value">{getQuantity(product.id)}</span>
                          <button
                            type="button"
                            className="product-card__qty-btn"
                            onClick={(e) => { e.stopPropagation(); adjustQuantity(product.id, 1) }}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <div className="product-card__actions">
                          <button
                            className="product-card__btn"
                            onClick={(e) => { e.stopPropagation(); handleAddToCart(product) }}
                            data-require-auth="true"
                          >
                            Add to Cart
                          </button>
                          <button
                            className={`product-card__wishlist ${wishlist.has(product.id) ? 'product-card__wishlist--active' : ''}`}
                            onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id) }}
                            aria-label="Add to wishlist"
                            data-require-auth="true"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.has(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </main>

        {showNotification && (
          <div style={{
            position: 'fixed',
            top: '5rem',
            right: '2rem',
            transform: 'translateX(0)',
            background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%)',
            color: 'var(--white)',
            padding: '1rem 1.5rem',
            borderRadius: '999px',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.95rem',
            fontWeight: '600',
            zIndex: 1000,
            animation: 'slideInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {notificationMessage}
          </div>
        )}

        {detailProduct && (() => {
          const photos = detailProduct.images && detailProduct.images.length ? detailProduct.images : [detailProduct.image]
          const photoIndex = getPhotoIndex(detailProduct.id) % photos.length
          return (
            <div className="product-modal-overlay" onClick={() => setDetailProduct(null)}>
              <div className="product-modal" onClick={(e) => e.stopPropagation()}>
                <button className="product-modal__close" onClick={() => setDetailProduct(null)} aria-label="Close">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <div className="product-modal__gallery">
                  <img src={photos[photoIndex]} alt={detailProduct.name} />
                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="product-card__photo-nav product-card__photo-nav--prev"
                        style={{ opacity: 1 }}
                        onClick={(e) => changePhoto(e, detailProduct.id, photos.length, -1)}
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="product-card__photo-nav product-card__photo-nav--next"
                        style={{ opacity: 1 }}
                        onClick={(e) => changePhoto(e, detailProduct.id, photos.length, 1)}
                        aria-label="Next photo"
                      >
                        <ChevronRight size={16} />
                      </button>
                      <span className="product-card__photo-count">{photoIndex + 1} / {photos.length}</span>
                    </>
                  )}
                </div>
                <div className="product-modal__body">
                  <span className="product-modal__category">{detailProduct.category}</span>
                  <h2 className="product-modal__name">{detailProduct.name}</h2>
                  <StarRating rating={detailProduct.rating} />
                  <span className="product-card__price">
                    {detailProduct.originalPrice && detailProduct.originalPrice > detailProduct.price && (
                      <span className="product-card__price--original">₱{detailProduct.originalPrice.toFixed(2)}</span>
                    )}
                    ₱{detailProduct.price.toFixed(2)}
                  </span>
                  {detailProduct.description && (
                    <p className="product-modal__desc">{detailProduct.description}</p>
                  )}
                  <div className="product-card__qty">
                    <button
                      type="button"
                      className="product-card__qty-btn"
                      onClick={() => adjustQuantity(detailProduct.id, -1)}
                      disabled={getQuantity(detailProduct.id) <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="product-card__qty-value">{getQuantity(detailProduct.id)}</span>
                    <button
                      type="button"
                      className="product-card__qty-btn"
                      onClick={() => adjustQuantity(detailProduct.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <div className="product-card__actions">
                    <button
                      className="product-card__btn"
                      onClick={() => handleAddToCart(detailProduct)}
                      data-require-auth="true"
                    >
                      Add to Cart
                    </button>
                    <button
                      className={`product-card__wishlist ${wishlist.has(detailProduct.id) ? 'product-card__wishlist--active' : ''}`}
                      onClick={() => onToggleWishlist(detailProduct.id)}
                      aria-label="Add to wishlist"
                      data-require-auth="true"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.has(detailProduct.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })()}
      </div>
    </>
  )
}

export default ShopPage
