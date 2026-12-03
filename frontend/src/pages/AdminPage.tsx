import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, createProduct, deleteProduct } from "../api/products";
import { fetchAllOrders, type Order, updateOrderStatus } from "../api/orders";
import type { Product } from "../types/product";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    description: "",
    style: "",
    category_id: 1, 
  });

  const loadProducts = () => {
    fetchProducts().then(setProducts);
  };

  useEffect(() => {
    if (activeTab === "products") {
      loadProducts();
    } else {
      fetchAllOrders().then(setOrders).catch(console.error);
    }
  }, [activeTab]);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createProduct({
        name: formData.name,
        brand: formData.brand,
        price: Number(formData.price),
        description: formData.description,
        style: formData.style,
        category_id: Number(formData.category_id),
      } as any); 
      
      setIsModalOpen(false);
      setFormData({ name: "", brand: "", price: "", description: "", style: "", category_id: 1 });
      loadProducts(); 
    } catch (error) {
      console.error("Ошибка при создании товара:", error);
      alert("Не удалось создать товар. Проверьте консоль.");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Вы уверены, что хотите удалить этот товар?")) {
      try {
        await deleteProduct(id);
        loadProducts(); 
      } catch (error) {
        console.error("Ошибка при удалении:", error);
        alert("Не удалось удалить товар.");
      }
    }
  };

  return (
    <main className="page" style={{ paddingTop: "0" }}>
      
      {/* Заголовок */}
      <div 
        className="page-heading" 
        style={{ 
          marginTop: "0", 
          paddingTop: "10px", 
          justifyContent: "space-between", 
          alignItems: "center" 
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
            Панель управления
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
            Админка
          </h1>
        </div>

        <Link 
          to="/" 
          style={{ 
            color: "#211d27", 
            textShadow: `
              0px 0px 5px rgba(255, 255, 255, 2), 
              0px 0px 15px rgba(255, 255, 255, 2), 
              0px 0px 30px rgba(255, 255, 255, 1),
              0px 0px 50px rgba(255, 255, 255, 0.8),
              0px 0px 70px rgba(255, 255, 255, 0.6)
            `, 
            fontWeight: "800",
            fontSize: "22px", 
            textDecoration: "underline",
            marginBottom: "10px",
            display: "inline-block"
          }}
        >
          ← На сайт
        </Link>
      </div>

      <div className="admin-container">
        <div className="admin-tabs">
          <button 
            className={`admin-tab ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            Склад
          </button>
          <button 
            className={`admin-tab ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            Заказы
          </button>
        </div>

        {activeTab === "products" && (
          <>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "15px" }}>
              <button className="reset-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setIsModalOpen(true)}>
                + Добавить товар
              </button>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Название</th>
                    <th>Бренд</th>
                    <th>Цена</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name}</td>
                      <td>{p.brand}</td>
                      <td>{Number(p.price).toLocaleString("ru-RU")} ₽</td>
                      <td>
                        <button className="admin-btn edit">Изм.</button>
                        <button className="admin-btn delete" onClick={() => handleDelete(p.id)}>Удал.</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {orders.length === 0 ? (
              <p style={{ textAlign: "center", color: "#211d27", fontWeight: "700" }}>Заказов пока нет</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} style={{ background: "rgba(255,255,255,0.9)", borderRadius: "12px", padding: "20px", border: "1px solid #e0d4f5" }}>
                  
                  {/* ЗАГОЛОВОК ЗАКАЗА И ВЫБОР СТАТУСА */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ccc", paddingBottom: "15px", marginBottom: "15px" }}>
                    <div>
                      <strong style={{ fontSize: "18px", color: "#211d27" }}>Заказ #{order.id}</strong>
                      <span style={{ marginLeft: "10px", color: "#77717e", fontSize: "14px" }}>
                        {new Date(order.created_at).toLocaleDateString("ru-RU")}
                      </span>
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                      <strong style={{ color: "#8055c7", fontSize: "20px" }}>
                        {Number(order.total_price).toLocaleString("ru-RU")} ₽
                      </strong>
                      
                      <select 
                        value={order.status} 
                        onChange={async (e) => {
                          const newStatus = e.target.value;
                          await updateOrderStatus(order.id, newStatus);
                          fetchAllOrders().then(setOrders);
                        }}
                        style={{
                          padding: "8px 12px",
                          borderRadius: "8px",
                          border: "2px solid #8055c7",
                          background: "#ffffff",
                          color: "#211d27",
                          fontWeight: "700",
                          cursor: "pointer",
                          outline: "none"
                        }}
                      >
                        <option value="created">Оформлен</option>
                        <option value="shipped">Отправлен</option>
                        <option value="delivered">Доставлен</option>
                        <option value="cancelled">Отменен</option>
                      </select>
                    </div>
                  </div>

                  {/* СПИСОК ТОВАРОВ В ЗАКАЗЕ */}
                  {order.items.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", marginBottom: "8px", color: "#4a4552" }}>
                      <span>{item.product_name} (Размер: {item.size})</span>
                      <span>{item.quantity} шт.</span>
                      <span>{Number(item.price_at_moment).toLocaleString("ru-RU")} ₽</span>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ color: "white", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>Новый товар</h2>
            <form onSubmit={handleAddProduct} className="admin-form">
              <input 
                placeholder="Название" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} required 
              />
              <input 
                placeholder="Бренд" 
                value={formData.brand} 
                onChange={(e) => setFormData({...formData, brand: e.target.value})} required 
              />
              <input 
                type="number" 
                placeholder="Цена" 
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})} required 
              />
              <input 
                placeholder="Стиль (Casual, Y2K и т.д.)" 
                value={formData.style} 
                onChange={(e) => setFormData({...formData, style: e.target.value})} 
              />
              <textarea 
                placeholder="Описание" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
              />
              
              <div className="modal-actions">
                <button type="button" className="admin-btn delete" onClick={() => setIsModalOpen(false)}>Отмена</button>
                <button type="submit" className="reset-btn" style={{ width: "auto" }}>Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}