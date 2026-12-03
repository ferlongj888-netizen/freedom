import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const success = await login(email, password);
    if (success) {
      navigate("/profile");
    }
  };

  return (
    <main className="page" style={{ paddingTop: "20px" }}>
      
      {/* ЗАГОЛОВОК "ВХОД" В СТИЛЕ КОРЗИНЫ */}
      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto 30px auto", 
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
          Вход
        </h1>
      </div>

      {/* БЕЛАЯ КАРТОЧКА С ФОРМОЙ */}
      <div style={{ 
        maxWidth: "450px", 
        margin: "0 auto", 
        background: "#ffffff", 
        borderRadius: "16px", 
        border: "1px solid #e0d4f5", 
        padding: "40px 30px" 
      }}>
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Email */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", textAlign: "left" }}>
            <label style={{ fontSize: "14px", fontWeight: "700", color: "#211d27" }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mail.ru"
              required
              style={{
                padding: "12px 15px",
                borderRadius: "10px",
                border: "1px solid #e0d4f5",
                fontSize: "15px",
                outline: "none",
                background: "#f9f9f9",
                color: "#211d27"
              }}
            />
          </div>

          {/* Пароль */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", textAlign: "left" }}>
            <label style={{ fontSize: "14px", fontWeight: "700", color: "#211d27" }}>Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
              style={{
                padding: "12px 15px",
                borderRadius: "10px",
                border: "1px solid #e0d4f5",
                fontSize: "15px",
                outline: "none",
                background: "#f9f9f9",
                color: "#211d27"
              }}
            />
          </div>

          {error && <p style={{ color: "#cc0000", margin: 0, fontSize: "14px", fontWeight: "700", textAlign: "center" }}>{error}</p>}

          {/* Кнопка Войти */}
          <button 
            type="submit" 
            disabled={isLoading}
            style={{
              width: "100%",
              background: "#211d27",
              color: "#ffffff",
              border: "none",
              borderRadius: "10px",
              padding: "14px",
              fontSize: "16px",
              fontWeight: "800",
              cursor: isLoading ? "not-allowed" : "pointer",
              opacity: isLoading ? 0.7 : 1,
              transition: "background 0.2s",
              marginTop: "10px"
            }}
            onMouseOver={(e) => !isLoading && (e.currentTarget.style.background = "#8055c7")}
            onMouseOut={(e) => !isLoading && (e.currentTarget.style.background = "#211d27")}
          >
            {isLoading ? "Входим..." : "Войти"}
          </button>

        </form>

        {/* Ссылка на регистрацию */}
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#4a4552" }}>
          Нет аккаунта? <Link to="/register" style={{ color: "#8055c7", fontWeight: "800", textDecoration: "underline" }}>Зарегистрироваться</Link>
        </p>

      </div>
    </main>
  );
}