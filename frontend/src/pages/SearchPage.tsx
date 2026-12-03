import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { fetchProducts } from "../api/products";
import type { Product } from "../types/product";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  return (
    <main className="page">
      <div className="page-heading" style={{ justifyContent: "center", marginBottom: "40px" }}>
        <div>
          <p className="eyebrow">Найти своё</p>
          <h1>Поиск по каталогу</h1>
        </div>
      </div>

      <div className="search-page-container">
        <div className="search-wrapper">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
          <input
            type="text"
            className="search-input-large"
            placeholder="Введите название бренда или модели..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        {loading ? (
          <p style={{ textAlign: "center", color: "#fff", marginTop: "40px" }}>Загрузка...</p>
        ) : query.length === 0 ? (
          <p className="search-hint">Начните вводить запрос, чтобы увидеть результаты</p>
        ) : filtered.length === 0 ? (
          <p className="search-hint">По запросу «{query}» ничего не найдено. Попробуйте другое слово.</p>
        ) : (
          <div className="products-grid" style={{ marginTop: "40px" }}>
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="product-style">{product.style}</span>
                  <span className="image-placeholder">F</span>
                </div>
                <div className="product-info">
                  <p className="product-brand">{product.brand}</p>
                  <h2>{product.name}</h2>
                  <p className="product-description">{product.description}</p>
                  <div className="product-bottom">
                    <strong className="product-price">
                      {Number(product.price).toLocaleString("ru-RU")} ₽
                    </strong>
                    <Link to="/" className="add-button" style={{ textAlign: "center" }}>
                      В каталог
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <Link to="/" className="back-link" style={{ color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.8)", textDecoration: "underline", fontSize: "18px", fontWeight: "bold" }}>
            ← Вернуться в каталог
          </Link>
        </div>
      </div>
    </main>
  );
}