import React, { useEffect, useMemo, useState } from "react";

export default function BetHistory({ bets: propsBets }) {
  const [bets, setBets] = useState([]);
  const [activeTab, setActiveTab] = useState("ALL");
  const [visible, setVisible] = useState(false);

  const isMobile = window.innerWidth < 768;

  useEffect(() => {
    if (propsBets && propsBets.length) {
      setBets(propsBets);
    } else {
      try {
        const data =
          JSON.parse(localStorage.getItem("bets")) || [];
        setBets(data);
      } catch {
        setBets([]);
      }
    }

    setTimeout(() => setVisible(true), 100);
  }, [propsBets]);

  const filteredBets = useMemo(() => {
    if (activeTab === "ALL") return bets;

    return bets.filter(
      (b) => (b.status || "pending").toUpperCase() === activeTab
    );
  }, [bets, activeTab]);

  return (
    <div
      style={{
        padding: "20px",
        boxSizing: "border-box",
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.4s ease"
      }}
    >
      {/* Tabs */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          flexWrap: "wrap",
          gap: "8px"
        }}
      >
        {["ALL", "PENDING", "WON", "LOST"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              background:
                activeTab === tab ? "#2563eb" : "#e5e7eb",
              color: activeTab === tab ? "#fff" : "#111",
              fontWeight: "600"
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredBets.length === 0 ? (
        <div
          style={{
            background: "#0f172a",
            borderRadius: "14px",
            padding: "40px",
            textAlign: "center",
            color: "#94a3b8",
            border: "1px solid #1e293b"
          }}
        >
          📄 No bets yet
        </div>
      ) : isMobile ? (
        <div
          style={{
            display: "grid",
            gap: "12px"
          }}
        >
          {filteredBets.map((bet) => (
            <div
              key={bet.id}
              style={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: "14px",
                padding: "14px"
              }}
            >
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#fff",
                  marginBottom: "10px",
                  lineHeight: "1.5"
                }}
              >
                {bet.match}
              </div>

              <Info label="Pick" value={bet.option || bet.pick} />
              <Info label="Odds" value={bet.odds} />
              <Info label="Stake" value={`$${bet.stake}`} />
              <Info
                label="Win"
                value={`$${bet.possibleWin || bet.win}`}
                blue
              />

              <div style={{ marginTop: "10px" }}>
                <StatusBadge
                  status={bet.status || "pending"}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            background: "#0f172a",
            borderRadius: "14px",
            overflowX: "auto",
            border: "1px solid #1e293b"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#1e293b",
                  color: "#fff"
                }}
              >
                {[
                  "Date",
                  "Match",
                  "Pick",
                  "Odds",
                  "Stake",
                  "Win",
                  "Status"
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "14px",
                      textAlign: "left",
                      fontSize: "13px"
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredBets.map((bet, i) => (
                <BetHistoryRow
                  key={bet.id}
                  bet={bet}
                  index={i}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function BetHistoryRow({ bet, index }) {
  const isEven = index % 2 === 0;

  return (
    <tr
      style={{
        background: isEven ? "#0f172a" : "#111c31",
        transition: "0.2s"
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "#1e293b")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.background = isEven
          ? "#0f172a"
          : "#111c31")
      }
    >
      <td style={td}>{bet.date}</td>
      <td style={td}>{bet.match}</td>
      <td style={td}>{bet.option || bet.pick}</td>

      <td style={{ ...td, textAlign: "center" }}>
        {bet.odds}
      </td>

      <td style={{ ...td, textAlign: "center" }}>
        ${bet.stake}
      </td>

      <td style={{ ...td, textAlign: "center" }}>
        ${bet.possibleWin || bet.win}
      </td>

      <td style={td}>
        <StatusBadge status={bet.status || "pending"} />
      </td>
    </tr>
  );
}

function Info({ label, value, blue }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "8px",
        fontSize: "14px"
      }}
    >
      <span style={{ color: "#94a3b8" }}>{label}</span>

      <span
        style={{
          color: blue ? "#60a5fa" : "#fff",
          fontWeight: "600"
        }}
      >
        {value}
      </span>
    </div>
  );
}

function StatusBadge({ status }) {
  const s = status.toLowerCase();

  const styles = {
    pending: { bg: "#f59e0b", text: "#fff" },
    won: { bg: "#10b981", text: "#fff" },
    lost: { bg: "#ef4444", text: "#fff" }
  };

  const style = styles[s] || styles.pending;

  return (
    <span
      style={{
        background: style.bg,
        color: style.text,
        padding: "5px 10px",
        borderRadius: "8px",
        fontSize: "12px",
        textTransform: "capitalize",
        fontWeight: "700"
      }}
    >
      {s}
    </span>
  );
}

const td = {
  padding: "14px",
  fontSize: "13px",
  borderBottom: "1px solid #1e293b",
  color: "#e2e8f0"
};