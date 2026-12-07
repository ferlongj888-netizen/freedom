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
      p.brand.toLowerCase().includes(query.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(query.toLowerCase()))
    );
  }, [products, query]);

  return (
    <main className="page" style={{ paddingTop: "0", position: "relative" }}>
      
      <Link 
        to="/catalog" 
        style={{ 
          position: "absolute",
          top: "10px",
          right: "0",
          color: "#211d27", 
          textShadow: "0px 0px 10px rgba(255, 255, 255, 1), 0px 0px 20px rgba(255, 255, 255, 1)", 
          fontWeight: "800",
          fontSize: "20px",
          textDecoration: "underline",
          zIndex: 10
        }}
      >
        ← В каталог
      </Link>

      <div 
        className="page-heading" 
        style={{ 
          marginTop: "0", 
          paddingTop: "10px", 
          justifyContent: "center", 
          textAlign: "center",
          marginBottom: "20px"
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
              textTransform: "uppercase"
            }}
          >
            Найти своё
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
              margin: 0
            }}
          >
            Поиск по каталогу
          </h1>
        </div>
      </div>

      <div className="search-page-container">
        
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          {loading ? (
            <p style={{ color: "#211d27", fontSize: "18px", fontWeight: "700", textShadow: "0 0 10px rgba(255,255,255,1)" }}>Загрузка...</p>
          ) : query.length === 0 ? (
            <p style={{ color: "#211d27", fontSize: "20px", fontWeight: "800", textShadow: "0 0 10px rgba(255,255,255,1)" }}>
              Начните вводить запрос, чтобы увидеть результаты
            </p>
          ) : filtered.length === 0 ? (
            <p style={{ color: "#211d27", fontSize: "20px", fontWeight: "800", textShadow: "0 0 10px rgba(255,255,255,1)" }}>
              По запросу «{query}» ничего не найдено.
            </p>
          ) : null}
        </div>

        <div 
          className="search-wrapper" 
          style={{ 
            position: "relative", 
            marginBottom: "30px",
            maxWidth: "600px",
            margin: "0 auto" 
          }}
        >
          <FontAwesomeIcon 
            icon={faMagnifyingGlass} 
            className="search-icon" 
            style={{ 
              position: "absolute", 
              left: "20px", 
              top: "50%", 
              transform: "translateY(-50%)", 
              color: "#8055c7", 
              fontSize: "20px",
              pointerEvents: "none"
            }} 
          />
          <input
            type="text"
            className="search-input-large"
            placeholder="Введите название бренда, модели или артикул..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              width: "100%",
              padding: "16px 20px 16px 55px",
              borderRadius: "20px",
              border: "2px solid rgba(128, 85, 199, 0.3)",
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(10px)",
              fontSize: "18px",
              color: "#211d27",
              outline: "none",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#8055c7";
              e.currentTarget.style.boxShadow = "0 0 0 5px rgba(128, 85, 199, 0.2), 0 10px 30px rgba(0, 0, 0, 0.15)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(128, 85, 199, 0.3)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
            }}
          />
        </div>

        {!loading && query.length > 0 && filtered.length > 0 && (
          <div className="products-grid" style={{ marginTop: "40px" }}>
            {filtered.map((product) => {
              const imgUrl = product.image_url || product.images?.find((img) => img.is_main)?.url || product.images?.[0]?.url;
              
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="product-style">{product.style}</span>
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
                    <div className="product-bottom">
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
                      <Link to="/catalog" className="add-button" style={{ textAlign: "center" }}>
                        В каталог
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}