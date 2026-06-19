import { useState, useMemo, useEffect } from 'react'
import LoginPage from './LoginPage.jsx'
import SignUpPage from './SignUpPage.jsx'
import LandingPage from './LandingPage.jsx'
import ServicesPage from './ServicesPage.jsx'
import PawlorPage from './PawlorPage.jsx'
import PawtelPage from './PawtelPage.jsx'
import PawcademyPage from './PawcademyPage.jsx'
import VetConsultationsPage from './VetConsultationsPage.jsx'
import ShopPage from './ShopPage.jsx'
import CartPage from './CartPage.jsx'
import AboutUsPage from './AboutUsPage.jsx'
import MyPetPage from './MyPetPage.jsx'
import PetProfilePage from './PetProfilePage.jsx'
import BookedServicesPage from './BookedServicesPage.jsx'
import LoadingScreen from './LoadingScreen.jsx'
import Navbar from './Navbar.jsx'
import AuthGuard from './AuthGuard.jsx'

function App() {
  const [view, setView] = useState(() => {
    return localStorage.getItem('currentView') || 'landing'
  })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [returnTo, setReturnTo] = useState('landing')
  const [pets, setPets] = useState([])
  const [selectedPet, setSelectedPet] = useState(null)
  const [scrollToFaq, setScrollToFaq] = useState(false)
  const [scrollToMap, setScrollToMap] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState(new Set())

  useEffect(() => {
    localStorage.setItem('currentView', view)
  }, [view])

  const addToCart = (productId) => {
    const allProducts = [
      { id: 1, name: 'Blue Wilderness Treats', price: 18.00, rating: 5, image: '/products/treats1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 2, name: 'Pet Feeding Tray', price: 18.00, rating: 5, image: '/products/tray1.png', badge: 'New', category: 'Pawvide Pet Food Boosters' },
      { id: 3, name: 'Whimzees Dental Chews', price: 18.00, rating: 5, image: '/products/chews1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 4, name: 'Grain-Free Wet Food', price: 18.00, rating: 5, image: '/products/wetfood1.png', badge: 'Sale', category: 'Pawvide Fresh Pet Meals' },
      { id: 5, name: 'Organic Training Bites', price: 18.00, rating: 5, image: '/products/bites1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 6, name: 'Love Corn Crunch', price: 18.00, rating: 5, image: '/products/crunch1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 7, name: 'Premium Wet Food Tub', price: 18.00, rating: 5, image: '/products/wetfood2.png', badge: 'Sale', category: 'Pawvide Fresh Pet Meals' },
      { id: 8, name: 'Mini Jerky Strips', price: 18.00, rating: 5, image: '/products/jerky1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 9, name: 'Salmon Meal Pouch', price: 22.00, rating: 5, image: '/products/salmon1.png', badge: 'New', category: 'Pawvide Fresh Pet Meals' },
      { id: 10, name: 'Beef Broth Topper', price: 14.00, rating: 5, image: '/products/broth1.png', badge: null, category: 'Pawvide Pet Food Boosters' },
      { id: 11, name: 'Chicken Freeze-Dried Bites', price: 20.00, rating: 5, image: '/products/chicken1.png', badge: null, category: 'Pawvide Freeze-Dried Treats' },
      { id: 12, name: 'Nutrient Powder', price: 16.00, rating: 5, image: '/products/powder1.png', badge: 'Sale', category: 'Pawvide Pet Food Boosters' },
    ]
    const product = allProducts.find(p => p.id === productId)

    if (product) {
      const existingItem = cartItems.find(item => item.id === productId)
      if (existingItem) {
        setCartItems(cartItems.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        ))
      } else {
        setCartItems([...cartItems, { ...product, quantity: 1 }])
      }
    }
  }

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId))
  }

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const next = new Set(prev)
      if (next.has(productId)) next.delete(productId)
      else next.add(productId)
      return next
    })
  }

  const serviceDropdown = [
    { label: 'Pet Grooming', onClick: () => setView('pawlor') },
    { label: 'Pet Hotel & Daycare', onClick: () => setView('pawtel') },
    { label: 'Pet Training', onClick: () => setView('pawcademy') },
    { label: 'Vet Consultation', onClick: () => setView('vet') },
    { label: 'Pet Essentials', onClick: () => setView('shop') },
  ]

  const aboutDropdown = [
    { label: 'FAQs', onClick: () => { setScrollToFaq(true); setView('about') } },
    { label: 'Location Map', onClick: () => { setScrollToMap(true); setView('about') } },
  ]

  const goToLogin = () => {
    setReturnTo(view)
    setView('login')
  }

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    setView(returnTo)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setView('landing')
  }

  useEffect(() => {
    if (view === 'about') {
      // Reset scroll flags after navigating so repeated clicks still work
      const timer = setTimeout(() => {
        setScrollToFaq(false)
        setScrollToMap(false)
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [view])

  const navbarProps = useMemo(() => {
    const goToLoginWithReturn = () => {
      setReturnTo(view)
      setView('login')
    }

    if (view === 'landing') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
        links: [
          { label: 'Home', onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }), active: true },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: [
          { label: 'Sign in', onClick: goToLoginWithReturn },
          { label: 'Sign up', onClick: () => setView('signup') },
        ],
        pets,
      }
    }
    if (view === 'services') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => {}, active: true, dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'cart') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => {}, active: true },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'about') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => {}, active: true, dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'mypet') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => {}, active: true },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'shop') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => {}, active: true },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'bookings') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => {}, active: true },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'pawlor' || view === 'pawtel' || view === 'pawcademy' || view === 'vet') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'petprofile') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
        ],
        rightAction: isAuthenticated
          ? { label: 'Logout', onClick: handleLogout }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    return null
  }, [view, isAuthenticated, pets])

  const showNavbar = view === 'landing' || view === 'services' || view === 'cart' || view === 'about' || view === 'mypet' || view === 'shop' || view === 'bookings' || view === 'pawlor' || view === 'pawtel' || view === 'pawcademy' || view === 'vet' || view === 'petprofile'

  return (
    <>
      <LoadingScreen />
      {showNavbar && navbarProps && <Navbar {...navbarProps} />}
      {view === 'landing' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <LandingPage onGoToServices={() => setView('services')} onRequireSignUp={() => setView('signup')} />
        </AuthGuard>
      )}
      {view === 'login' && (
        <LoginPage
          onSwitchToSignUp={() => setView('signup')}
          onSwitchToLanding={() => setView('landing')}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {view === 'signup' && (
        <SignUpPage onSwitchToLogin={() => setView('login')} onSwitchToLanding={() => setView('landing')} />
      )}
      {view === 'services' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <ServicesPage
            onSwitchToLanding={() => setView('landing')}
            onGoToService={(serviceKey) => setView(serviceKey)}
            isAuthenticated={isAuthenticated}
            onRequireAuth={goToLogin}
            onRequireSignUp={() => setView('signup')}
            onLogout={handleLogout}
          />
        </AuthGuard>
      )}
      {view === 'shop' && (
        <ShopPage
          cartItems={cartItems}
          wishlist={wishlist}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onToggleWishlist={toggleWishlist}
          onGoToCart={() => setView('cart')}
        />
      )}
      {view === 'cart' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <CartPage
            onSwitchToLanding={() => setView('landing')}
            onSwitchToServices={() => setView('services')}
            cartItems={cartItems}
            onRemoveFromCart={removeFromCart}
          />
        </AuthGuard>
      )}
      {view === 'about' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <AboutUsPage scrollToFaq={scrollToFaq} scrollToMap={scrollToMap} />
        </AuthGuard>
      )}
      {view === 'mypet' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <MyPetPage 
            pets={pets}
            onAddPet={(newPet) => {
              const petWithId = {
                ...newPet,
                id: Date.now().toString(),
                color: '#0b3c3f'
              }
              setPets([...pets, petWithId])
            }}
            onViewPet={(pet) => {
              setSelectedPet(pet)
              setView('petprofile')
            }}
            onBack={() => setView('landing')} 
          />
        </AuthGuard>
      )}
      {view === 'petprofile' && selectedPet && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PetProfilePage 
            pet={selectedPet}
            onBack={() => {
              setSelectedPet(null)
              setView('mypet')
            }}
            onDelete={(petToDelete) => {
              setPets(prev => prev.filter(p => p.id !== petToDelete.id))
              setSelectedPet(null)
            }}
            isAuthenticated={isAuthenticated}
          />
        </AuthGuard>
      )}
      {view === 'bookings' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <BookedServicesPage />
        </AuthGuard>
      )}
      {view === 'pawlor' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawlorPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} />
        </AuthGuard>
      )}
      {view === 'pawtel' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawtelPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} />
        </AuthGuard>
      )}
      {view === 'pawcademy' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawcademyPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} />
        </AuthGuard>
      )}
      {view === 'vet' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <VetConsultationsPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} />
        </AuthGuard>
      )}
    </>
  )
}

export default App
