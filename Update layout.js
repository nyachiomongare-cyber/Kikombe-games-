export const metadata = {
  title: "Kikombe Game - Football + Aviator | Virtual Coins Only",
  description: "Play football predictions and Aviator crash game with virtual coins. No real money.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ 
        margin: 0, 
        padding: 0, 
        fontFamily: "Arial, sans-serif", 
        background: "#F5F5F5" 
      }}>
        <div style={{ 
          background: "#000", 
          color: "#fff", 
          padding: "12px 20px", 
          textAlign: "center",
          fontWeight: "bold"
        }}>
          ⚽ Kikombe Game — VIRTUAL COINS ONLY • NO REAL MONEY
        </div>
        {children}
        <div style={{ 
          textAlign: "center", 
          padding: 20, 
          fontSize: 12, 
          color: "#888" 
        }}>
          Kikombe Game © 2026 • Virtual coins only • No deposit • No cash-out • Play for fun
        </div>
      </body>
    </html>
  );
    }
