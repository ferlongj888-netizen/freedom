import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFavoriteStore } from "../stores/favoriteStore";
import { useCartStore } from "../stores/cartStore";
import { useAuthStore } from "../stores/authStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";

export default function FavoritesPage() {
  const favorites = useFavoriteStore((state) => state.favorites);
  const fetchMyFavorites = useFavoriteStore((state) => state.fetchMyFavorites);
  const toggleFavorite = useFavoriteStore((state) => state.toggle);
  const isLoading = useFavoriteStore((state) => state.isLoading);

  const addItem = useCartStore((state) => state.addItem);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  useEffect(() => {
    if (user) {
      fetchMyFavorites();
    }
  }, [user, fetchMyFavorites]);

  const handleAddToCart = (productId: number) => {
    if (!user) {
      navigate("/login");
      return;
    }

    const size = selectedSizes[productId];
    if (!size) return;

    addItem(productId, size);

    setSelectedSizes((prev) => {
      const newSizes = { ...prev };
      delete newSizes[productId];
      return newSizes;
    });
  };

  if (!user) {
    return (
      <main className="page" style={{ paddingTop: "0" }}>
        <div className="page-heading" style={{ marginTop: "0", paddingTop: "10px", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <p className="eyebrow" style={{ color: "#211d27", textShadow: "0px 0px 15px rgba(255, 255, 255, 1)", marginBottom: "10px", fontSize: "24px", fontWeight: "800", letterSpacing: "2px", textTransform: "uppercase" }}>
              Ваш выбор
            </p>
            <h1 style={{ color: "#211d27", textShadow: `-4px -4px 0 #fff, 4px -4px 0 #fff, -4px 4px 0 #fff, 4px 4px 0 #fff, 0 0 20px #fff`, fontSize: "52px", margin: 0 }}>
              Избранное
            </h1>
          </div>
        </div>
        <p style={{ color: "#211d27", textAlign: "center", fontWeight: "800", fontSize: "22px", marginTop: "20px", textShadow: "0px 0px 10px rgba(255, 255, 255, 1)" }}>
          Пожалуйста, <Link to="/login" style={{ color: "#8055c7", textDecoration: "underline" }}>войдите в аккаунт</Link>.
        </p>
      </main>
    );
  }

  return (
    <main className="page" style={{ paddingTop: "0" }}>
      <div className="page-heading" style={{ marginTop: "0", paddingTop: "10px", justifyContent: "center", marginBottom: "40px" }}>
        <div style={{ textAlign: "center" }}>
          <p className="eyebrow" style={{ color: "#211d27", textShadow: "0px 0px 15px rgba(255, 255, 255, 1)", marginBottom: "10px", fontSize: "24px", fontWeight: "800", letterSpacing: "2px", textTransform: "uppercase" }}>
            Ваш выбор
          </p>
          <h1 style={{ color: "#211d27", textShadow: `-4px -4px 0 #fff, 4px -4px 0 #fff, -4px 4px 0 #fff, 4px 4px 0 #fff, 0 0 20px #fff`, fontSize: "52px", margin: 0 }}>
            Избранное
          </h1>
        </div>
      </div>

      {isLoading && <p style={{ textAlign: "center", color: "#fff" }}>Загрузка...</p>}

      {!isLoading && favorites.length === 0 && (
        <p style={{ color: "#211d27", textAlign: "center", fontWeight: "800", fontSize: "22px", marginTop: "20px", textShadow: "0px 0px 10px rgba(255, 255, 255, 1)" }}>
          Здесь пока нет товаров, которые вам понравились.
        </p>
      )}

      {!isLoading && favorites.length > 0 && (
        <section className="products-grid">
          {favorites.map((product) => {
            const imgUrl = product.image_url || product.images?.find((img) => img.is_main)?.url || product.images?.[0]?.url;

            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="product-style">{product.style}</span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(product.id, product);
                    }}
                    style={{
                      position: "absolute",
                      top: "14px",
                      right: "14px",
                      background: "rgba(255, 255, 255, 0.9)",
                      border: "none",
                      borderRadius: "50%",
                      width: "36px",
                      height: "36px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: "18px",
                      color: "#cc0000",
                      zIndex: 2,
                    }}
                  >
                    <FontAwesomeIcon icon={faHeartSolid} />
                  </button>

                  {imgUrl ? (
                    <img
                      src={imgUrl.startsWith("http") ? imgUrl : `http://127.0.0.1:8000${imgUrl}`}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <span className="image-placeholder">F</span>
                  )}
                </div>

                <div className="product-info">
                  <p className="product-brand">{product.brand}</p>
                  <h2>{product.name}</h2>
                  <p className="product-description">{product.description}</p>
                  
                  <div className="size-picker">
                    <span>Размер:</span>
                    {["XS", "S", "M"].map((size) => (
                      <button
                        className={`size-button ${selectedSizes[product.id] === size ? "selected" : ""}`}
                        key={size}
                        type="button"
                        onClick={() =>
                          setSelectedSizes((prev) => ({
                            ...prev,
                            [product.id]: size,
                          }))
                        }
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" }}>
                    <strong className="product-price">
                      {Number(product.price).toLocaleString("ru-RU")} ₽
                    </strong>
                    <button
                      className="add-button"
                      type="button"
                      disabled={!selectedSizes[product.id]}
                      onClick={() => handleAddToCart(product.id)}
                      style={{ padding: "8px 12px", fontSize: "12px" }} 
                    >
                      {selectedSizes[product.id] ? "В корзину" : "Выбрать"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}