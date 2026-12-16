"use client";
import { useState, useEffect } from "react";
import { auth, googleProvider, db } from "../lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const MATCHES = [
  { id: 1, home: "Man United", away: "Arsenal", odd: 2.5 },
  { id: 2, home: "Gor Mahia", away: "AFC Leopards", odd: 2.5 },
  { id: 3, home: "Real Madrid", away: "Barcelona", odd: 2.5 },
  { id: 4, home: "Man City", away: "Liverpool", odd: 2.5 },
  { id: 5, home: "Chelsea", away: "Tottenham", odd: 2.5 },
];

export default function Home() {
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const ref = doc(db, "users", u.uid);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          await setDoc(ref, { name: u.displayName, email: u.email, coins: 1000 });
          setCoins(1000);
        } else {
          setCoins(snap.data().coins);
        }
      }
    });
  }, []);

  const login = () => signInWithPopup(auth, googleProvider);
  const logout = () => signOut(auth);

  const bet = async (match, pick, stake) => {
    if (coins < stake) return setMessage("Not enough coins!");
    // For V1 demo: 40% chance to win
    const win = Math.random() < 0.4;
    const newCoins = win ? coins - stake + Math.floor(stake * match.odd) : coins - stake;
    setCoins(newCoins);
    await updateDoc(doc(db, "users", user.uid), { coins: newCoins });
    setMessage(win ? `🎉 You won! +${Math.floor(stake * match.odd)} coins on ${match.home} vs ${match.away}` : `❌ Lost ${stake} coins. Try again!`);
  };

  if (!user) {
    return (
      <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
        <h1>⚽ Kikombe Game</h1>
        <p>VIRTUAL COINS ONLY - NO REAL MONEY</p>
        <p>Predict football, win coins, top the leaderboard.</p>
        <button onClick={login} style={{ padding: "12px 20px", background: "#000", color: "#fff", borderRadius: 10 }}>Login with Google</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 500, margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b>Hi, {user.displayName?.split(" ")[0]}</b>
        <b>🪙 {coins} coins</b>
      </div>
      <p style={{ background: "#FFF3CD", padding: 10, borderRadius: 8 }}>VIRTUAL COINS ONLY - NO REAL MONEY. NO DEPOSIT. NO CASH-OUT.</p>
      <h2>Today's Matches</h2>
      {MATCHES.map(m => (
        <div key={m.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 12, marginBottom: 10 }}>
          <b>{m.home} vs {m.away}</b><br/>Win = 2.5x
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button onClick={() => bet(m, "home", 100)}>Home - 100</button>
            <button onClick={() => bet(m, "draw", 100)}>Draw - 100</button>
            <button onClick={() => bet(m, "away", 100)}>Away - 100</button>
          </div>
        </div>
      ))}
      {message && <p>{message}</p>}
      <button onClick={logout}>Logout</button>
      <p style={{ fontSize: 12, color: "#666", marginTop: 20 }}>Next: Aviator Crash + Leaderboard in Step 2</p>
    </div>
  );
      }
