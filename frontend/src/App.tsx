import { useEffect, useState, useRef } from "react";
import { Link, Route, Routes, useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMagnifyingGlass, 
  faCartShopping, 
  faFaceSmile, 
  faHeart, 
  faGear,
  faRightFromBracket,
  faHouse,
  faArrowRightToBracket
} from "@fortawesome/free-solid-svg-icons";

import HomePage from "./pages/HomePage"; 
import CatalogPage from "./pages/CatalogPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import FavoritesPage from "./pages/FavoritesPage";
import SearchPage from "./pages/SearchPage";
import AdminPage from "./pages/AdminPage"; 
import ProfilePage from "./pages/ProfilePage"; 
import ProtectedRoute from "./components/ProtectedRoute";

import { useAuthStore } from "./stores/authStore";
import { useCartStore } from "./stores/cartStore";
import { useFavoriteStore } from "./stores/favoriteStore";
import "./App.css";

function App() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const cartItems = useCartStore((state) => state.items);
  const fetchMyCart = useCartStore((state) => state.fetchMyCart);
  const fetchMyFavorites = useFavoriteStore((state) => state.fetchMyFavorites);
  const navigate = useNavigate();
  const location = useLocation();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const queryParams = new URLSearchParams(location.search);
  const currentCategory = queryParams.get("category");

  useEffect(() => {
    if (user) {
      fetchMyCart();
      fetchMyFavorites();
    }
  }, [user, fetchMyCart, fetchMyFavorites]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    setIsProfileMenuOpen(false);
    window.location.href = "/"; 
  };

  return (
    <>
      <header className="site-header">
        <div className="header-left">
          <Link className="logo" to="/">
            freedom<span>.</span>
          </Link>
          <p className="logo-subtitle">онлайн-магазин брендовой одежды</p>
          <div className="header-meta">
            <span className="location-text">Калуга</span>
            
            <div className="audience-switch">
              <Link 
                to="/catalog?category=4" 
                className={currentCategory === "4" ? "active" : ""}
                style={{ textDecoration: "none" }}
              >
                Взрослые
              </Link>
              <Link 
                to="/catalog?category=5" 
                className={currentCategory === "5" ? "active" : ""}
                style={{ textDecoration: "none" }}
              >
                Дети
              </Link>
            </div>
          </div>
        </div>

        <div className="header-right">
          <div className="search-btn" onClick={() => navigate("/search")}>
            <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon-small" />
            <span>Поиск</span>
          </div>

          <div className="top-icons">
            <Link to="/favorites" className="icon-link" title="Избранное">
              <FontAwesomeIcon icon={faHeart} />
            </Link>
            <Link to="/cart" className="icon-link" title="Корзина">
              <FontAwesomeIcon icon={faCartShopping} />
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </Link>
            
            {user?.role === "admin" && (
              <Link to="/admin" className="icon-link" title="Админка">
                <FontAwesomeIcon icon={faGear} />
              </Link>
            )}

            {user ? (
              <div className="profile-dropdown-container" ref={profileRef}>
                <div 
                  className="icon-link" 
                  title="Профиль" 
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                >
                  <FontAwesomeIcon icon={faFaceSmile} />
                </div>

                {isProfileMenuOpen && (
                  <div className="profile-dropdown">
                    <div className="dropdown-header">
                      <p className="dropdown-name">{user.name}</p>
                      <p className="dropdown-email">{user.email}</p>
                    </div>
                    <hr className="dropdown-divider" />
                    
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>
                      <FontAwesomeIcon icon={faHouse} style={{ marginRight: "10px", color: "#8055c7" }} /> На главную
                    </Link>
                    
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Мои заказы</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Промокоды</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Возвраты</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Отзывы и вопросы</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Мои данные</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Способы оплаты</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Чат с поддержкой</Link>
                    
                    <hr className="dropdown-divider" />
                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      Выйти <FontAwesomeIcon icon={faRightFromBracket} style={{ marginLeft: "auto" }} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="icon-link" title="Вход">
                <FontAwesomeIcon icon={faArrowRightToBracket} />
              </Link>
            )}
          </div>
        </div>
      </header>

      <nav className="category-nav">
        <Link to="/catalog?category=4,5" className={currentCategory === "4,5" ? "active" : ""}>Одежда</Link>
        <Link to="/catalog?category=2" className={currentCategory === "2" ? "active" : ""}>Обувь</Link>
        <Link to="/catalog?category=3" className={currentCategory === "3" ? "active" : ""}>Аксессуары</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route 
          path="/catalog" 
          element={
            <ProtectedRoute>
              <CatalogPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/cart" 
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/favorites" 
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/search" 
          element={
            <ProtectedRoute>
              <SearchPage />
            </ProtectedRoute>
          } 
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;