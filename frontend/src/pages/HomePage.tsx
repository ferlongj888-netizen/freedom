import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVk, faInstagram, faTelegram } from "@fortawesome/free-brands-svg-icons";

export default function HomePage() {
  return (
    <main style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      minHeight: "80vh", 
      padding: "10px 30px 80px 10px",
      textAlign: "center",
      position: "relative"
    }}>
      
      {/* Заголовок с белым свечением */}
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
          fontSize: "clamp(32px, 5vw, 56px)",
          fontFamily: "'Lilita One', cursive",
          marginBottom: "30px",
          letterSpacing: "2px"
        }}
      >
        Добро пожаловать во FREEDOM
      </h1>

      {/* Контейнер для видео */}
      <div style={{ 
        width: "100%", 
        maxWidth: "300px", 
        borderRadius: "30px", 
        overflow: "hidden", 
        boxShadow: `
          0 20px 60px rgba(0,0,0,0.5), 
          0 0 30px rgba(128, 85, 199, 0.6), 
          0 0 60px rgba(128, 85, 199, 0.4), 
          0 0 100px rgba(128, 85, 199, 0.2)
        `,
        border: "2px solid rgba(255, 255, 255, 0.3)",
        background: "#440379",
        position: "relative"
      }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <source src="/hero.mp4" type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>
      </div>

      {/* Кнопка "Перейти в каталог" */}
      <Link 
        to="/catalog" 
        style={{
          marginTop: "30px",
          padding: "15px 40px",
          background: "#8055c7",
          color: "#fff",
          borderRadius: "30px",
          fontSize: "18px",
          fontWeight: "600",
          textDecoration: "none",
          boxShadow: "0 10px 25px rgba(128, 85, 199, 0.4)",
          transition: "transform 0.2s, background 0.2s",
          marginBottom: "60px"
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.background = "#211d27";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "#8055c7";
        }}
      >
        Перейти в каталог
      </Link>

      {/* ФУТЕР (СПРАВА ВНИЗУ, БЕЛЫЙ ТЕКСТ С ФИОЛЕТОВОЙ ОБВОДКОЙ) */}
      <footer style={{
        position: "absolute",
        bottom: "5px",
        right: "5px",
        textAlign: "right",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        textShadow: `
          -0px 2px 0 #370986,  
          2px -0px 0 #2b0662,
          -0px  2px 0 #290663,
          2px  2px 0 #2f0978,
           0px  0px 10px rgba(44, 7, 105, 0.8)
        `, // Фиолетовая обводка
        fontWeight: "400" // Жирный шрифт
      }}>
        <p style={{ fontSize: "16px", margin: 0 }}>
          © 2026 Брендовый магазин FREEDOM. Все права защищены.
        </p>
        <p style={{ fontSize: "16px", margin: 0 }}>
          Контакты: +7 (920) 891-08-88, г. Калуга, ул. Суворова, д. 21А
        </p>

        {/* Иконки соцсетей */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "15px", marginTop: "5px" }}>
          <a href="https://vk.com" target="_blank" rel="noopener noreferrer" style={{ color: "#2f37d9", fontSize: "22px", transition: "color 0.2s", textShadow: "none" }} onMouseOver={(e) => (e.currentTarget.style.color = "#8055c7")} onMouseOut={(e) => (e.currentTarget.style.color = "#ffffff")}>
            <FontAwesomeIcon icon={faVk} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#b517e1", fontSize: "22px", transition: "color 0.2s", textShadow: "none" }} onMouseOver={(e) => (e.currentTarget.style.color = "#8055c7")} onMouseOut={(e) => (e.currentTarget.style.color = "#ffffff")}>
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="https://t.me" target="_blank" rel="noopener noreferrer" style={{ color: "#1a8cdd", fontSize: "22px", transition: "color 0.2s", textShadow: "none" }} onMouseOver={(e) => (e.currentTarget.style.color = "#8055c7")} onMouseOut={(e) => (e.currentTarget.style.color = "#ffffff")}>
            <FontAwesomeIcon icon={faTelegram} />
          </a>
        </div>
      </footer>

    </main>
  );
}