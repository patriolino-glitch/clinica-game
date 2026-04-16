import { useState } from "react";

const PRIZES = [
  { id: "10off", emoji: "🦷", label: "10% OFF na Limpeza" },
  { id: "free", emoji: "🎁", label: "Avaliação Gratuita" },
  { id: "kit", emoji: "🪥", label: "Kit de Higiene" },
  { id: "20off", emoji: "✨", label: "20% OFF Clareamento" },
  { id: "try", emoji: "🔄", label: "Tente novamente" },
];

function randomPrize() {
  return PRIZES[Math.floor(Math.random() * PRIZES.length)];
}

export default function App() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    setTimeout(() => {
      const prize = randomPrize();
      setResult(prize);
      setSpinning(false);
    }, 1500);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial"
    }}>
      
      <h1 style={{ marginBottom: 20 }}>
        🦷 Clínica Zelte
      </h1>

<p style={{ marginBottom: 20, color: "#ccc" }}>
  Gire e ganhe benefícios exclusivos no seu atendimento
</p>
      <button onClick={spin}
        disabled={spinning}
        style={{
  padding: 20,
  fontSize: 20,
  borderRadius: 12,
  background: "#2563eb",
  border: "none",
  cursor: "pointer",
  color: "#fff",
  fontWeight: "bold",
  boxShadow: "0 4px 20px rgba(37,99,235,0.5)"
}}>
        {spinning ? "Girando..." : "GIRAR"}
      </button>

      {result && (
        <div style={{
          marginTop: 30,
          padding: 20,
          background: "#0f172a",
border: "1px solid #2563eb",
boxShadow: "0 0 20px rgba(37,99,235,0.3)",
          borderRadius: 10,
          textAlign: "center"
        }}>
          <div style={{ fontSize: 40 }}>{result.emoji}</div>
          <div style={{ marginTop: 10 }}>
            🎉 Você ganhou: <strong>{result.label}</strong>
          </div>
        </div>
      )}
    </div>
  );
}