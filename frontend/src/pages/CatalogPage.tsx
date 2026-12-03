import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products";
import type { Product } from "../types/product";
import { useCartStore } from "../stores/cartStore";
import { useAuthStore } from "../stores/authStore";
import { useNavigate } from "react-router-dom";

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  const addItem = useCartStore((state) => state.addItem);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchProducts()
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
  }, []);

  const handleAddToCart = (productId: number) => {
    if (!user) {
      navigate("/login");
      return;
    }
    
    const size = selectedSizes[productId];
    if (!size) return;

    // Вызываем добавление (не ждем завершения)
    addItem(productId, size);

    // Сразу сбрасываем подсветку размера
    setSelectedSizes((prev) => {
      const newSizes = { ...prev };
      delete newSizes[productId];
      return newSizes;
    });
  };

  return (
    <main className="page">
      <div className="page-heading" style={{ justifyContent: "center", textAlign: "center", marginBottom: "40px" }}>
        <div>
          {/* Стили для "Новая коллекция" (черный с белым свечением) */}
          <p 
            style={{ 
              color: "#211d27", 
              textShadow: "0px 0px 15px rgba(255, 255, 255, 1), 0px 0px 30px rgba(255, 255, 255, 1)", 
              marginBottom: "10px",
              fontSize: "24px",
              fontWeight: "800",
              letterSpacing: "2px",
              textTransform: "uppercase"
            }}
          >
            Новая коллекция
          </p>
          
          {/* Стили для "Одежда с характером" (черный с толстой белой обводкой) */}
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
              margin: 0
            }}
          >
            Одежда с характером
          </h1>
        </div>
      </div>

      {loading && <p style={{ textAlign: "center", marginTop: "50px", color: "#fff" }}>Загрузка...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>Ошибка: {error}</p>}

      {!loading && !error && (
        <section className="products-grid" aria-label="Каталог товаров">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <span className="product-style">{product.style}</span>
                <span className="image-placeholder">F</span>
              </div>

              <div className="product-info">
                <p className="product-brand">{product.brand}</p>
                <h2>{product.name}</h2>
                <p className="product-description">{product.description}</p>
                
                <div className="size-picker">
                  <span>Размер:</span>
                  {["XS", "S", "M"].map((size) => (
                    <button
                      className={`size-button ${selectedSizes[product.id] === size ? 'selected' : ''}`}
                      key={size}
                      type="button"
                      onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <div className="product-bottom">
                  <strong className="product-price">
                    {Number(product.price).toLocaleString("ru-RU")} ₽
                  </strong>
                  <button 
                    className="add-button" 
                    type="button"
                    disabled={!selectedSizes[product.id]}
                    onClick={() => handleAddToCart(product.id)}
                  >
                    {selectedSizes[product.id] ? "В корзину" : "Выберите размер"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}