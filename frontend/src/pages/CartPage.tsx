import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../stores/cartStore";
import { useAuthStore } from "../stores/authStore";
import { createOrder } from "../api/orders";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearLocalCart = useCartStore((state) => state.clearLocalCart);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) {
    return (
      <main className="page" style={{ paddingTop: "0" }}>
        <div style={{ 
          maxWidth: "1200px", 
          margin: "40px auto 30px auto", 
          textAlign: "center" 
        }}>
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
              fontFamily: "'Lilita One', cursive"
            }}
          >
            Корзина
          </h1>
        </div>

        <div style={{ 
          maxWidth: "600px", 
          margin: "0 auto", 
          background: "#ffffff", 
          borderRadius: "16px", 
          border: "1px solid #e0d4f5", 
          padding: "40px 30px",
          textAlign: "center"
        }}>
          <p style={{ 
            color: "#211d27", 
            fontSize: "22px", 
            fontWeight: "800",
            margin: "0 0 20px 0"
          }}>
            Войдите в аккаунт
          </p>
          <Link 
            to="/login" 
            style={{ 
              display: "inline-block",
              background: "#211d27",
              color: "#ffffff",
              padding: "14px 30px",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "800",
              textDecoration: "none",
              transition: "background 0.2s"
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#8055c7")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#211d27")}
          >
            Войти
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="page" style={{ paddingTop: "0" }}>
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          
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
              margin: "0 0 20px 0" 
            }}
          >
            Корзина пуста
          </h1>

          <p 
            style={{ 
              color: "#211d27", 
              textShadow: `
                0px 0px 5px rgba(255, 255, 255, 1), 
                0px 0px 15px rgba(255, 255, 255, 1), 
                0px 0px 30px rgba(255, 255, 255, 1),
                0px 0px 50px rgba(255, 255, 255, 0.8)
              `, 
              textAlign: "center",
              fontWeight: "800",
              fontSize: "22px",
              marginBottom: "5px"
            }}
          >
            Добавьте товары из каталога, чтобы оформить заказ.
          </p>

          <Link 
            className="back-link" 
            to="/"
            style={{ 
              color: "#211d27", 
              textShadow: `
                0px 0px 5px rgba(255, 255, 255, 1), 
                0px 0px 15px rgba(255, 255, 255, 1), 
                0px 0px 30px rgba(255, 255, 255, 1),
                0px 0px 50px rgba(255, 255, 255, 0.8)
              `, 
              fontWeight: "800",
              fontSize: "26px", 
              textDecoration: "underline",
              display: "block",
              marginTop: "0px"
            }}
          >
            Перейти в каталог
          </Link>

        </div>
      </main>
    );
  }

  const totalSum = items.reduce((acc, item) => acc + (Number(item.product.price) * item.quantity), 0);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setError(null);
    try {
      await createOrder();
      clearLocalCart();
      navigate("/profile");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Ошибка оформления заказа");
      setIsCheckingOut(false);
    }
  };

  return (
    <main className="page" style={{ paddingTop: "0" }}>
      
      {/* ЗАГОЛОВОК "КОРЗИНА" */}
      <div style={{ 
        maxWidth: "1200px", 
        margin: "20px auto 15px auto", 
        display: "flex", 
        alignItems: "baseline", 
        gap: "15px" 
      }}>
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
            fontFamily: "'Lilita One', cursive"
          }}
        >
          Корзина
        </h1>
        <span style={{ fontSize: "20px", fontWeight: "800", color: "#211d27", textShadow: "0px 0px 10px rgba(255,255,255,1)" }}>
          {items.reduce((acc, item) => acc + item.quantity, 0)} товаров
        </span>
      </div>

      {/* ОБЩИЙ КОНТЕЙНЕР */}
      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto", 
        background: "#ffffff", 
        borderRadius: "16px", 
        border: "1px solid #e0d4f5", 
        padding: "30px" 
      }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: "30px", alignItems: "start" }}>
          
          {/* ЛЕВАЯ КОЛОНКА: Список товаров */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {items.map((item) => (
                <div 
                  key={item.id} 
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    background: "#f9f9f9", 
                    borderRadius: "12px", 
                    padding: "15px 20px", 
                    border: "1px solid #eee",
                    gap: "20px"
                  }}
                >
                  <div style={{ 
                    width: "80px", 
                    height: "80px", 
                    background: "#f4f0fa", 
                    borderRadius: "10px", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    flexShrink: 0
                  }}>
                    <span style={{ fontSize: "32px", color: "#8055c7", fontFamily: "'Lilita One', cursive" }}>F</span>
                  </div>

                  <div style={{ flex: 1 }}>
                    <p style={{ color: "#8055c7", fontSize: "12px", fontWeight: "800", margin: "0 0 4px 0", textTransform: "uppercase" }}>
                      {item.product.brand}
                    </p>
                    <h2 style={{ fontSize: "18px", margin: "0 0 6px 0", color: "#211d27" }}>
                      {item.product.name}
                    </h2>
                    <p style={{ fontSize: "13px", color: "#8d8793", margin: 0 }}>
                      Размер: {item.size}
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f4f0fa", borderRadius: "8px", padding: "5px 8px" }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                        disabled={item.quantity <= 1}
                        style={{ background: "none", border: "none", fontSize: "16px", cursor: item.quantity <= 1 ? "not-allowed" : "pointer", color: item.quantity <= 1 ? "#ccc" : "#211d27" }}
                      >
                        −
                      </button>
                      <span style={{ fontWeight: "700", width: "18px", textAlign: "center", color: "#211d27", fontSize: "14px" }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ background: "none", border: "none", fontSize: "16px", cursor: "pointer", color: "#211d27" }}
                      >
                        +
                      </button>
                    </div>

                    <strong style={{ fontSize: "16px", color: "#8055c7", minWidth: "80px", textAlign: "right" }}>
                      {Number(item.product.price).toLocaleString("ru-RU")} ₽
                    </strong>

                    <button 
                      onClick={() => removeItem(item.id)}
                      style={{ 
                        background: "none", 
                        color: "#cc0000", 
                        border: "1px solid #ffcccc", 
                        borderRadius: "8px", 
                        padding: "6px 10px", 
                        fontSize: "12px", 
                        fontWeight: "700", 
                        cursor: "pointer",
                        transition: "0.2s"
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ПРАВАЯ КОЛОНКА: Сумма заказа */}
          <div style={{ 
            background: "#f9f9f9", 
            borderRadius: "12px", 
            padding: "20px 25px",
            border: "1px solid #eee"
          }}>
            <h2 style={{ fontSize: "20px", margin: "0 0 15px 0", color: "#211d27", borderBottom: "1px solid #e0d4f5", paddingBottom: "12px" }}>
              Сумма заказа
            </h2>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px", color: "#4a4552" }}>
              <span>{items.length} товаров</span>
              <span>{totalSum.toLocaleString("ru-RU")} ₽</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px", color: "#4a4552" }}>
              <span>Скидка</span>
              <span style={{ color: "#cc0000" }}>0 ₽</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", borderTop: "1px solid #e0d4f5", paddingTop: "12px", fontSize: "16px", fontWeight: "800", color: "#211d27" }}>
              <span>Итого</span>
              <span style={{ color: "#8055c7" }}>{totalSum.toLocaleString("ru-RU")} ₽</span>
            </div>

            {error && <p style={{ color: "#cc0000", margin: "0 0 10px 0", fontSize: "13px", fontWeight: "700" }}>{error}</p>}

            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              style={{
                width: "100%",
                background: "#211d27",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                padding: "14px",
                fontSize: "15px",
                fontWeight: "800",
                cursor: isCheckingOut ? "not-allowed" : "pointer",
                opacity: isCheckingOut ? 0.7 : 1,
                transition: "background 0.2s"
              }}
              onMouseOver={(e) => !isCheckingOut && (e.currentTarget.style.background = "#8055c7")}
              onMouseOut={(e) => !isCheckingOut && (e.currentTarget.style.background = "#211d27")}
            >
              {isCheckingOut ? "Оформляем..." : "К оформлению"}
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}