import { useEffect, useState, useRef } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMagnifyingGlass, 
  faCartShopping, 
  faFaceSmile, 
  faHeart, 
  faGear,
  faRightFromBracket
} from "@fortawesome/free-solid-svg-icons";

import CatalogPage from "./pages/CatalogPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import FavoritesPage from "./pages/FavoritesPage";
import SearchPage from "./pages/SearchPage";
import AdminPage from "./pages/AdminPage"; 
import ProtectedRoute from "./components/ProtectedRoute";

import { useAuthStore } from "./stores/authStore";
import { useCartStore } from "./stores/cartStore";
import "./App.css";

function App() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const cartItems = useCartStore((state) => state.items);
  const fetchMyCart = useCartStore((state) => state.fetchMyCart);
  const navigate = useNavigate();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  // Ссылка на контейнер меню
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      fetchMyCart();
    }
  }, [user, fetchMyCart]);

  // Закрытие меню при клике вне его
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
    navigate("/");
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
              <span className="active">Взрослые</span>
              <span>Дети</span>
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
                    
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Мои заказы</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Промокоды</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Возвраты</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Отзывы и вопросы</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Мои данные</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Способы оплаты</Link>
                    <Link to="/" className="dropdown-item" onClick={() => setIsProfileMenuOpen(false)}>Чат с поддержкой</Link>
                    
                    <hr className="dropdown-divider" />
                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      Выйти <FontAwesomeIcon icon={faRightFromBracket} style={{ marginLeft: "auto" }} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="login-link">Вход</Link>
            )}
          </div>
        </div>
      </header>

      <nav className="category-nav">
        <Link to="/">Одежда</Link>
        <Link to="/">Обувь</Link>
        <Link to="/">Аксессуары</Link>
      </nav>

      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/search" element={<SearchPage />} />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<CatalogPage />} />
      </Routes>
    </>
  );
}

export default App;