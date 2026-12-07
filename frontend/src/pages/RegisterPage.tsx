import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth"; 

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await registerUser({ name, email, password });
      navigate("/login"); 
    } catch (err: any) {
      setError(err.response?.data?.detail || "Ошибка при регистрации");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page" style={{ paddingTop: "0" }}>
      
      <div 
        className="page-heading" 
        style={{ 
          marginTop: "0", 
          paddingTop: "20px", 
          justifyContent: "center", 
          textAlign: "center",
          marginBottom: "30px"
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
            Добро пожаловать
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
            Регистрация
          </h1>
        </div>
      </div>
      <div style={{
        maxWidth: "450px",
        margin: "0 auto",
        background: "#ffffff",
        borderRadius: "24px",
        padding: "40px 30px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
      }}>
        
        {error && (
          <p style={{ color: "#cc0000", textAlign: "center", marginBottom: "20px", fontWeight: "700" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "700", color: "#211d27" }}>Имя</label>
            <input
              type="text"
              placeholder="Как к вам обращаться?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1.5px solid #e0d4f5",
                background: "#f9f9f9",
                fontSize: "16px",
                outline: "none",
                transition: "border 0.2s"
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#8055c7"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#e0d4f5"}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "700", color: "#211d27" }}>Email</label>
            <input
              type="email"
              placeholder="Ваш email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1.5px solid #e0d4f5",
                background: "#f9f9f9",
                fontSize: "16px",
                outline: "none",
                transition: "border 0.2s"
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#8055c7"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#e0d4f5"}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "700", color: "#211d27" }}>Пароль</label>
            <input
              type="password"
              placeholder="Придумайте пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1.5px solid #e0d4f5",
                background: "#f9f9f9",
                fontSize: "16px",
                outline: "none",
                transition: "border 0.2s"
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#8055c7"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#e0d4f5"}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              marginTop: "10px",
              padding: "16px",
              background: "#211d27",
              color: "#ffffff",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "800",
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "background 0.2s"
            }}
            onMouseOver={(e) => !isLoading && (e.currentTarget.style.background = "#8055c7")}
            onMouseOut={(e) => !isLoading && (e.currentTarget.style.background = "#211d27")}
          >
            {isLoading ? "Создаем..." : "Создать аккаунт"}
          </button>

        </form>

        <p style={{ textAlign: "center", marginTop: "20px", color: "#4a4552", fontSize: "14px" }}>
          Уже есть аккаунт? <Link to="/login" style={{ color: "#8055c7", fontWeight: "800", textDecoration: "underline" }}>Войти</Link>
        </p>

      </div>
    </main>
  );
}