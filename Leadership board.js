"use client";
import { useState, useEffect } from "react";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../../lib/firebase";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const q = query(collection(db, "users"), orderBy("coins", "desc"), limit(10));
      const snap = await getDocs(q);
      setLeaders(snap.docs.map(d => d.data()));
    };
    load();
  }, []);

  return (
    <div style={{ border: "1px solid #ddd", padding: 14, borderRadius: 12, marginTop: 20 }}>
      <h2>🏆 Top 10 — Kenya Leaderboard</h2>
      {leaders.length === 0 && <p>No players yet. Be the first!</p>}
      {leaders.map((l, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}>
          <span>{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i+1}.`} {l.name || "Player"}</span>
          <b>🪙 {l.coins}</b>
        </div>
      ))}
    </div>
  );
    }
