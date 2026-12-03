import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";
import { fetchOrders, type Order } from "../api/orders";
import "./ProfilePage.css"; 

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
    <main className="page">
      <div className="profile-account-layout">
        
        {/* ЛЕВОЕ МЕНЮ */}
        <aside className="profile-account-sidebar">
          <h2 className="profile-account-title">Профиль</h2>
          <Link to="/profile" className="profile-account-link active">Мои заказы {orders.length > 0 && `(${orders.length})`}</Link>
          <Link to="/profile" className="profile-account-link">Возвраты</Link>
          <Link to="/profile" className="profile-account-link">Отзывы и вопросы</Link>
          <Link to="/profile" className="profile-account-link">Промокоды</Link>
          <Link to="/profile" className="profile-account-link">Мои данные</Link>
          <Link to="/profile" className="profile-account-link">Способы оплаты</Link>
          <Link to="/profile" className="profile-account-link">Чат с поддержкой</Link>
          <Link to="/profile" className="profile-account-link">Выйти</Link>
        </aside>

        {/* ПРАВАЯ ЧАСТЬ (Сами заказы) */}
        <section className="profile-account-content">
          <h1 className="profile-account-heading">Заказы {orders.length > 0 && `(${orders.length})`}</h1>

          {loading && <p>Загрузка...</p>}
          
          {!loading && orders.length === 0 && (
            <div className="profile-account-empty">
              <p>У вас пока нет заказов.</p>
              <Link to="/" className="profile-account-btn">Перейти в каталог</Link>
            </div>
          )}

          {!loading && orders.length > 0 && (
            <div className="profile-account-orders">
              {orders.map((order) => (
                <div key={order.id} className="profile-account-order-card">
                  <div className="profile-account-order-header">
                    <div>
                      <strong>Заказ #{order.id}</strong>
                      <span className="profile-account-order-date">
                        {new Date(order.created_at).toLocaleDateString("ru-RU")}
                      </span>
                    </div>
                    <span className="profile-account-order-status">
                      {order.status === "created" ? "Оформлен" : order.status}
                    </span>
                  </div>
                  
                  <div className="profile-account-order-items">
                    {order.items.map((item) => (
                      <div key={item.id} className="profile-account-order-item">
                        <span>{item.product_name} (Размер: {item.size})</span>
                        <span>{item.quantity} шт.</span>
                        <span>{Number(item.price_at_moment).toLocaleString("ru-RU")} ₽</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="profile-account-order-footer">
                    <span>Итого:</span>
                    <strong>{Number(order.total_price).toLocaleString("ru-RU")} ₽</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}