import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";
import { fetchOrders, type Order } from "../api/orders";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const fetchMyCart = useCartStore((state) => state.fetchMyCart);
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchMyCart();
      fetchOrders()
        .then(setOrders)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user, fetchMyCart]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <main className="page" style={{ paddingTop: "0" }}>
      
      <div 
        className="page-heading" 
        style={{ 
          marginTop: "0", 
          paddingTop: "20px", 
          justifyContent: "center", 
          textAlign: "center",
          marginBottom: "40px"
        }}
      >
        <div>
          <p 
            style={{ 
              color: "#211d27", 
              textShadow: "0px 0px 15px rgba(255, 255, 255, 1), 0px 0px 30px rgba(255, 255, 255, 1)", 
              marginBottom: "10px",
              fontSize: "20px",
              fontWeight: "800",
              letterSpacing: "2px",
              textTransform: "uppercase"
            }}
          >
            Личный кабинет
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
              fontFamily: "'Lilita One', cursive"
            }}
          >
            Заказы
          </h1>
        </div>
      </div>

      <div style={{
        maxWidth: "600px",
        margin: "0 auto",
        background: "#ffffff",
        borderRadius: "24px",
        padding: "50px 30px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        textAlign: "center"
      }}>
        
        {loading && <p style={{ color: "#4a4552", fontSize: "18px", fontWeight: "700" }}>Загрузка...</p>}
        
        {!loading && orders.length === 0 && (
          <div>
            <p style={{ 
              color: "#4a4552", 
              fontSize: "20px", 
              fontWeight: "700", 
              marginBottom: "30px" 
            }}>
              У вас пока нет заказов.
            </p>

            <Link 
              to="/catalog" 
              style={{
                display: "inline-block",
                padding: "14px 30px",
                background: "#8055c7",
                color: "#fff",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: "800",
                textDecoration: "none",
                transition: "background 0.2s"
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#211d27")}
              onMouseOut={(e) => (e.currentTarget.style.background = "#8055c7")}
            >
              Перейти в каталог
            </Link>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", textAlign: "left" }}>
            {orders.map((order) => (
              <div key={order.id} style={{ border: "1px solid #e0d4f5", borderRadius: "12px", padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #e0d4f5", paddingBottom: "10px", marginBottom: "15px" }}>
                  <div>
                    <strong style={{ color: "#211d27" }}>Заказ #{order.id}</strong>
                    <span style={{ marginLeft: "10px", color: "#8d8793", fontSize: "14px" }}>
                      {new Date(order.created_at).toLocaleDateString("ru-RU")}
                    </span>
                  </div>
                  <span style={{ color: "#8055c7", fontWeight: "700" }}>
                    {order.status === "created" ? "Оформлен" : order.status}
                  </span>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {order.items.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#4a4552" }}>
                      <span>{item.product_name} (Размер: {item.size})</span>
                      <span>{item.quantity} шт.</span>
                      <span>{Number(item.price_at_moment).toLocaleString("ru-RU")} ₽</span>
                    </div>
                  ))}
                </div>
                
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "15px", paddingTop: "10px", borderTop: "1px solid #e0d4f5", fontWeight: "700", color: "#211d27" }}>
                  <span>Итого:</span>
                  <strong>{Number(order.total_price).toLocaleString("ru-RU")} ₽</strong>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}