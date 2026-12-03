export default function FavoritesPage() {
  return (
    <main className="page" style={{ paddingTop: "0" }}>
      
      <div 
        className="page-heading" 
        style={{ 
          marginTop: "0", 
          paddingTop: "10px", 
          justifyContent: "center" 
        }}
      >
        <div style={{ textAlign: "center" }}>
          
          <p 
            className="eyebrow" 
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
            Ваш выбор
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
            Избранное
          </h1>

        </div>
      </div>

      {/* Нижний текст сделали с максимально широким свечением */}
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
          fontWeight: "800", // Сделали текст чуть жирнее для читаемости
          fontSize: "22px",
          marginTop: "20px"
        }}
      >
        Здесь скоро появятся товары, которые вам понравились.
      </p>

    </main>
  );
}