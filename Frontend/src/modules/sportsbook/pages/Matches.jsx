import React, { useState, useEffect } from "react";
import Banner from "../components/Banner";
import MatchCard from "../components/MatchCard";

export default function Matches({ onSelectBet }) {
  const [activeTab, setActiveTab] = useState("LIVE");
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedLeagues, setCollapsedLeagues] = useState({});
  const [favorites, setFavorites] = useState([]);

  const today = new Date().toDateString();

  const [matches, setMatches] = useState([
    {
      id: 1,
      league: "Premier League",
      teamA: "Man United",
      teamB: "Chelsea",
      isLive: true,
      minute: 34,
      status: "1H",
      score: "1-0",
      date: today,
      odds: { home: 1.8, draw: 3.2, away: 2.1 }
    },
    {
      id: 2,
      league: "Premier League",
      teamA: "Arsenal",
      teamB: "Liverpool",
      isLive: false,
      date: today,
      odds: { home: 2.0, draw: 3.1, away: 2.5 }
    },
    {
      id: 3,
      league: "La Liga",
      teamA: "Real Madrid",
      teamB: "Barcelona",
      isLive: false,
      date: "FUTURE",
      odds: { home: 1.9, draw: 3.0, away: 2.4 }
    }
  ]);

  // ✅ Load favorites
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites"));
      if (Array.isArray(saved)) setFavorites(saved);
    } catch {}
  }, []);

  // ✅ Save favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id]
    );
  };

  // 🔎 Filter by tab
  const tabFiltered = matches.filter((m) => {
    if (activeTab === "LIVE") return m.isLive;
    if (activeTab === "TODAY") return !m.isLive && m.date === today;
    if (activeTab === "UPCOMING") return m.date !== today && !m.isLive;
    if (activeTab === "FAVORITES") return favorites.includes(m.id);
    return true;
  });

  // 🔎 Search
  const searched = tabFiltered.filter((m) => {
    if (!searchTerm.trim()) return true;
    const t = searchTerm.toLowerCase();
    return (
      m.teamA.toLowerCase().includes(t) ||
      m.teamB.toLowerCase().includes(t)
    );
  });

  // 🏆 Group by league
  const grouped = searched.reduce((acc, m) => {
    if (!acc[m.league]) acc[m.league] = [];
    acc[m.league].push(m);
    return acc;
  }, {});

  const toggleLeague = (league) => {
    setCollapsedLeagues((prev) => ({
      ...prev,
      [league]: !prev[league]
    }));
  };

  const tabStyle = (tab) => ({
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: activeTab === tab ? "#2563eb" : "#e2e8f0",
    color: activeTab === tab ? "#fff" : "#111"
  });

  return (
    <div>
      <Banner />

      {/* Search */}
      <input
        placeholder="Search team..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          margin: "10px 0"
        }}
      />

      {/* Tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        {["LIVE", "TODAY", "UPCOMING", "FAVORITES"].map((tab) => (
          <button
            key={tab}
            style={tabStyle(tab)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Results */}
      {searched.length === 0 ? (
        <div>No matches found</div>
      ) : (
        Object.entries(grouped).map(([league, list]) => (
          <div key={league} style={{ marginBottom: "20px" }}>
            <div
              onClick={() => toggleLeague(league)}
              style={{
                background: "#1e293b",
                color: "#fff",
                padding: "10px",
                borderRadius: "6px",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>{league}</span>
              <span>{collapsedLeagues[league] ? "+" : "-"}</span>
            </div>

            {!collapsedLeagues[league] && (
              <div style={{ marginTop: "10px" }}>
                {list.map((match) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    onSelectBet={onSelectBet}
                    isFavorite={favorites.includes(match.id)}
                    toggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}