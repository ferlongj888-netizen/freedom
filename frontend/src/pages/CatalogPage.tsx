import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products";
import type { Product } from "../types/product";
import { useCartStore } from "../stores/cartStore";
import { useAuthStore } from "../stores/authStore";
import { useNavigate, useSearchParams } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { useFavoriteStore } from "../stores/favoriteStore";

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  const addItem = useCartStore((state) => state.addItem);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const toggleFavorite = useFavoriteStore((state) => state.toggle);
  const favorites = useFavoriteStore((state) => state.favorites);
  const isFavorite = (id: number) => favorites.some((p) => p.id === id);

  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    let fetchPromise;
    if (categoryId === "1") {
      fetchPromise = fetchProducts({});
    } else {
      fetchPromise = fetchProducts({ 
        category_id: categoryId ? Number(categoryId) : undefined 
      });
    }

    fetchPromise
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Ошибка загрузки");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
      
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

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

  return (
    <main className="page">
      <div
        className="page-heading"
        style={{
          justifyContent: "center",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <div>
          <p
            style={{
              color: "#211d27",
              textShadow: "0px 0px 15px rgba(255, 255, 255, 1), 0px 0px 30px rgba(255, 255, 255, 1)",
              marginBottom: "10px",
              fontSize: "24px",
              fontWeight: "800",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Новая коллекция
          </p>

          <h1
            style={{
              color: "#211d27",
              textShadow: `
                -4px -4px 0 #ffffff,  
                 4px -4px 0 #ffffff,
                -4px  4px 0 #ffffff,
                 4px  4px 0 #ffffff,
                -4px  0px 0 #ffffff,
                 4px  0px 0 #ffffff,
                 0px -4px 0 #ffffff,
                 0px  4px 0 #ffffff,
                 0px  0px 20px rgba(255, 255, 255, 1),
                 0px  0px 40px rgba(255, 255, 255, 1)
              `,
              fontSize: "52px",
              margin: 0,
            }}
          >
            Одежда с характером
          </h1>
        </div>
      </div>

      {loading && (
        <p style={{ textAlign: "center", marginTop: "50px", color: "#fff" }}>
          Загрузка...
        </p>
      )}
      {error && (
        <p style={{ color: "red", textAlign: "center" }}>Ошибка: {error}</p>
      )}

      {!loading && !error && (
        <section className="products-grid" aria-label="Каталог товаров">
          {products.map((product) => {
            const imgUrl = product.image_url || product.images?.find((img) => img.is_main)?.url || product.images?.[0]?.url;
            
            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="product-style">{product.style}</span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!user) {
                        navigate("/login");
                        return;
                      }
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
                      color: isFavorite(product.id) ? "#cc0000" : "#b3a3c7",
                      transition: "transform 0.2s, color 0.2s",
                      zIndex: 2,
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                    onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    <FontAwesomeIcon icon={isFavorite(product.id) ? faHeartSolid : faHeartRegular} />
                  </button>

                  {imgUrl ? (
                    <img
                      src={imgUrl.startsWith("http") ? imgUrl : `http://127.0.0.1:8000${imgUrl}`}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span className="image-placeholder">F</span>
                  )}
                </div>

                <div className="product-info">
                  <p className="product-brand">{product.brand}</p>
                  <h2>{product.name}</h2>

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

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <strong className="product-price">
                        {Number(product.price).toLocaleString("ru-RU")} ₽
                      </strong>
                      {product.sku && (
                        <span style={{ fontSize: "11px", color: "#8d8793", fontWeight: "600" }}>
                          Арт: {product.sku}
                        </span>
                      )}
                    </div>
                    
                    <button
                      className="add-button"
                      type="button"
                      disabled={!selectedSizes[product.id]}
                      onClick={() => handleAddToCart(product.id)}
                      style={{ padding: "6px 10px", fontSize: "11px" }} 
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