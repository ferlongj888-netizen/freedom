import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, createProduct, deleteProduct, updateProduct } from "../api/products";
import { fetchAllOrders, type Order, updateOrderStatus } from "../api/orders";
import type { Product } from "../types/product";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    description: "",
    style: "",
    image_url: "",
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

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({ name: "", brand: "", price: "", description: "", style: "", image_url: "", category_id: 1 });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      brand: product.brand,
      price: product.price.toString(),
      description: product.description,
      style: product.style,
      image_url: product.image_url || (product.images?.[0]?.url || ""),
      category_id: product.category_id || 1,
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const dataToSend = {
        name: formData.name,
        brand: formData.brand,
        price: Number(formData.price),
        description: formData.description,
        style: formData.style,
        image_url: formData.image_url,
        category_id: Number(formData.category_id),
      };

      if (editingId) {
        await updateProduct(editingId, dataToSend as any);
      } else {
        await createProduct(dataToSend as any); 
      }
      
      setIsModalOpen(false);
      loadProducts(); 
    } catch (error) {
      console.error("Ошибка при сохранении товара:", error);
      alert("Не удалось сохранить товар. Проверьте консоль.");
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
      
      <div className="page-heading" style={{ marginTop: "0", paddingTop: "10px", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ color: "#211d27", textShadow: "0px 0px 15px rgba(255, 255, 255, 1), 0px 0px 30px rgba(255, 255, 255, 1)", marginBottom: "10px", fontSize: "24px", fontWeight: "800", letterSpacing: "2px", textTransform: "uppercase" }}>
            Панель управления
          </p>
          <h1 style={{ color: "#211d27", textShadow: `-4px -4px 0 #ffffff, 4px -4px 0 #ffffff, -4px 4px 0 #ffffff, 4px 4px 0 #ffffff, -4px 0px 0 #ffffff, 4px 0px 0 #ffffff, 0px -4px 0 #ffffff, 0px 4px 0 #ffffff, 0px 0px 20px rgba(255, 255, 255, 1), 0px 0px 40px rgba(255, 255, 255, 1)`, fontSize: "52px", margin: 0 }}>
            Админка
          </h1>
        </div>
        <Link to="/" style={{ color: "#211d27", textShadow: "0px 0px 5px rgba(255, 255, 255, 2), 0px 0px 15px rgba(255, 255, 255, 2), 0px 0px 30px rgba(255, 255, 255, 1), 0px 0px 50px rgba(255, 255, 255, 0.8), 0px 0px 70px rgba(255, 255, 255, 0.6)", fontWeight: "800", fontSize: "22px", textDecoration: "underline", marginBottom: "10px", display: "inline-block" }}>
          ← На сайт
        </Link>
      </div>

      <div className="admin-container">
        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === "products" ? "active" : ""}`} onClick={() => setActiveTab("products")}>
            Склад
          </button>
          <button className={`admin-tab ${activeTab === "orders" ? "active" : ""}`} onClick={() => setActiveTab("orders")}>
            Заказы
          </button>
        </div>

        {activeTab === "products" && (
          <>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "15px" }}>
              <button className="reset-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={handleOpenCreate}>
                + Добавить товар
              </button>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Фото</th>
                    <th>ID</th>
                    <th>Название</th>
                    <th>Бренд</th>
                    <th>Цена</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const imgUrl = p.image_url || p.images?.find(img => img.is_main)?.url || p.images?.[0]?.url;
                    
                    return (
                      <tr key={p.id}>
                        <td>
                          {imgUrl ? (
                            <img 
                              src={imgUrl.startsWith("http") ? imgUrl : `http://127.0.0.1:8000${imgUrl}`} 
                              alt={p.name} 
                              style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "6px" }} 
                            />
                          ) : (
                            <span style={{ color: "#ccc", fontSize: "12px" }}>Нет</span>
                          )}
                        </td>
                        <td>{p.id}</td>
                        <td>{p.name}</td>
                        <td>{p.brand}</td>
                        <td>{Number(p.price).toLocaleString("ru-RU")} ₽</td>
                        <td>
                          <button className="admin-btn edit" onClick={() => handleOpenEdit(p)}>Изм.</button>
                          <button className="admin-btn delete" onClick={() => handleDelete(p.id)}>Удал.</button>
                        </td>
                      </tr>
                    );
                  })}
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
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ccc", paddingBottom: "15px", marginBottom: "15px" }}>
                    <div>
                      <strong style={{ fontSize: "18px", color: "#211d27" }}>Заказ #{order.id}</strong>
                      <span style={{ marginLeft: "10px", color: "#77717e", fontSize: "14px" }}>{new Date(order.created_at).toLocaleDateString("ru-RU")}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                      <strong style={{ color: "#8055c7", fontSize: "20px" }}>{Number(order.total_price).toLocaleString("ru-RU")} ₽</strong>
                      <select value={order.status} onChange={async (e) => { const newStatus = e.target.value; await updateOrderStatus(order.id, newStatus); fetchAllOrders().then(setOrders); }} style={{ padding: "8px 12px", borderRadius: "8px", border: "2px solid #8055c7", background: "#ffffff", color: "#211d27", fontWeight: "700", cursor: "pointer", outline: "none" }}>
                        <option value="created">Оформлен</option>
                        <option value="shipped">Отправлен</option>
                        <option value="delivered">Доставлен</option>
                        <option value="cancelled">Отменен</option>
                      </select>
                    </div>
                  </div>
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
            <h2 style={{ color: "white", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {editingId ? "Редактировать товар" : "Новый товар"}
            </h2>
            <form onSubmit={handleSaveProduct} className="admin-form">
              <input placeholder="Название" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              <input placeholder="Бренд" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} required />
              <input type="number" placeholder="Цена" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
              <input placeholder="Стиль (Casual, Y2K и т.д.)" value={formData.style} onChange={(e) => setFormData({...formData, style: e.target.value})} />
              
              <input placeholder="Ссылка на фото (например, /uploads/photo.jpg)" value={formData.image_url} onChange={(e) => setFormData({...formData, image_url: e.target.value})} />
              
              <select value={formData.category_id} onChange={(e) => setFormData({...formData, category_id: Number(e.target.value)})} style={{ padding: "10px", borderRadius: "10px", border: "1px solid #d1c4e9", background: "#f9f9f9" }}>
                <option value={1}>Одежда</option>
                <option value={2}>Обувь</option>
                <option value={3}>Аксессуары</option>
                <option value={4}>Взрослая</option>
                <option value={5}>Детская</option>
              </select>

              <textarea placeholder="Описание" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
              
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