import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../../core/api/api.js";
import { useI18n } from "../../core/i18n/useI18n.js";
import { useAuth } from "../../modules/auth/context/useAuth.js";
import { getBalance } from "../../modules/auth/services/authService.js";
import "../../modules/home/Home.css";

const sportsProviders = [
  { providerId: "fb", name: "FB", path: "/sports/fbsports" },
  { providerId: "saba", name: "SABA", path: "/sports/saba" },
  { providerId: "bti", name: "BTI", path: "/sports/bti" },
  { providerId: "cmd368", name: "CMD368", path: "/sports/cmd368" },
];

const categoryTabs = [
  { labelKey: "exclusive", path: "/" },
  { labelKey: "sports", path: "/sports" },
  { labelKey: "casino", path: "/casino" },
  { labelKey: "slots", path: "/slots" },
  { labelKey: "table", path: "/casino", activePath: "/table" },
  { labelKey: "crash", path: "/crash" },
  { labelKey: "fishing", disabled: true },
  { labelKey: "arcade", disabled: true },
  { labelKey: "lottery", path: "/lottery" },
];

const exclusiveCards = [
  { nameKey: "sports", path: "/sports" },
  { nameKey: "casino", path: "/casino" },
  { nameKey: "slots", path: "/slots" },
  { nameKey: "crash", path: "/crash" },
  { nameKey: "lottery", path: "/lottery" },
  { nameKey: "cockfight", path: "/cockfight" },
];

const categoryFallbackNames = {
  casino: ["Live Table", "Roulette", "Baccarat", "Dragon Tiger", "Card Room"],
  slots: ["Lucky Reels", "Golden Spin", "Fruit Spin", "Daily Jackpot", "Popular Slots"],
  crash: ["Crash Round", "Quick Multiplier", "Fast Round", "Live Crash", "Speed Play"],
  lottery: ["Daily Draw", "Number Result", "Lucky Ticket", "Evening Draw", "Local Draw"],
  cockfight: ["Live Match", "Arena Match", "Upcoming Round", "Match Result", "Popular Match"],
};

const titleKeys = {
  EXCLUSIVE: "exclusive",
  SPORTS: "sports",
  CASINO: "casino",
  SLOTS: "slots",
  CRASH: "crash",
  LOTTERY: "lottery",
  COCKFIGHT: "cockfight",
  WALLET: "wallet",
};

export default function PsdPage({ title, type, providerId, category }) {
  const wallet = useWalletSummary();
  const { t } = useI18n();
  const showPageChrome = type === "list" || type === "sports";

  return (
    <section className="psd-page">
      {showPageChrome ? (
        <>
          <Banner />
          <CategoryBar />
        </>
      ) : null}

      <div className="psd-section">
        <h1>{titleKeys[title] ? t(titleKeys[title]) : title}</h1>
        {type === "sports" && !providerId ? <ProviderEntryCards /> : null}
        {type === "sports" && providerId ? <SportsOdds providerId={providerId} /> : null}
        {type === "wallet" ? <WalletPanel wallet={wallet} /> : null}
        {type === "list" && title === "EXCLUSIVE" ? <ExclusiveCards /> : null}
        {type === "list" && title !== "EXCLUSIVE" ? (
          <ProviderGameCards providerId={providerId || "gameProvider"} category={category} title={title} />
        ) : null}
      </div>
    </section>
  );
}

function useWalletSummary() {
  const { isLoggedIn, token } = useAuth();
  const [wallet, setWallet] = useState({
    balance: null,
    status: "idle",
    token: "",
  });

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    let active = true;

    getBalance()
      .then((result) => {
        if (!active) return;
        const nextBalance = result.data?.balance;
        setWallet({
          balance: Number.isFinite(Number(nextBalance)) ? Number(nextBalance) : null,
          status: "ready",
          token,
        });
      })
      .catch(() => {
        if (!active) return;
        setWallet({ balance: null, status: "error", token });
      });

    return () => {
      active = false;
    };
  }, [isLoggedIn, token]);

  if (!isLoggedIn) {
    return {
      balance: null,
      status: "anonymous",
      isLoggedIn: false,
    };
  }

  if (wallet.token !== token) {
    return {
      balance: null,
      status: "loading",
      isLoggedIn: true,
    };
  }

  return {
    ...wallet,
    isLoggedIn,
  };
}

function formatWalletLabel(wallet, t) {
  if (wallet.status === "loading") return `${t("mainWallet")} --`;
  if (wallet.balance === null) return `${t("mainWallet")} --`;
  return `${t("mainWallet")} $${wallet.balance.toFixed(2)}`;
}

function WalletStrip({ wallet }) {
  const navigate = useNavigate();
  const { t } = useI18n();

  if (!wallet.isLoggedIn) return null;

  return (
    <div className="psd-wallet">
      <div className="wallet-copy">
        <span>{formatWalletLabel(wallet, t)}</span>
      </div>
      <button type="button" onClick={() => navigate("/deposit")}>{t("deposit")}</button>
    </div>
  );
}

function Banner() {
  return (
    <div className="psd-slider">
      <div>
        <strong>APC BET</strong>
        <span>Local sports, casino, slots, and wallet services in one clean account.</span>
      </div>
    </div>
  );
}

function CategoryBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();

  function isActive(tab) {
    const activePath = tab.activePath || tab.path;
    if (activePath === "/") return location.pathname === "/";
    return activePath && location.pathname.startsWith(activePath);
  }

  return (
    <nav className="psd-categories" aria-label="Betting categories">
      {categoryTabs.map((tab) => (
        <button
          className={isActive(tab) ? "active" : ""}
          disabled={tab.disabled}
          key={tab.labelKey}
          type="button"
          onClick={() => {
            if (tab.path) navigate(tab.path);
          }}
        >
          <span>{t(tab.labelKey).charAt(0).toUpperCase()}</span>
          {t(tab.labelKey)}
        </button>
      ))}
    </nav>
  );
}

function ExclusiveCards() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="psd-card-grid">
      {exclusiveCards.map((card) => (
        <ClickableCard key={card.nameKey} label={t(card.nameKey)} buttonLabel={t("enter")} onOpen={() => navigate(card.path)} />
      ))}
    </div>
  );
}

function ProviderEntryCards() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="psd-card-grid">
      {sportsProviders.map((provider) => (
        <ClickableCard
          key={provider.providerId}
          label={provider.name}
          buttonLabel={t("enter")}
          onOpen={() => navigate(provider.path)}
        />
      ))}
    </div>
  );
}

function cleanCardLabel(label) {
  return String(label || "")
    .replace(/^Development\s+/i, "")
    .replace(/\s+Placeholder$/i, "")
    .trim();
}

function ClickableCard({ label, subtitle, buttonLabel, onOpen }) {
  const displayLabel = cleanCardLabel(label);

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  }

  return (
    <article className="psd-card" role="button" tabIndex={0} onClick={onOpen} onKeyDown={handleKeyDown}>
      <div className="psd-image-placeholder">{displayLabel.charAt(0).toUpperCase()}</div>
      <strong>{displayLabel}</strong>
      {subtitle ? <p>{subtitle}</p> : null}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
      >
        {buttonLabel}
      </button>
    </article>
  );
}

function ProviderGameCards({ providerId, category, title }) {
  const [games, setGames] = useState([]);
  const [message, setMessage] = useState("");
  const { isLoggedIn } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  useEffect(() => {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    apiRequest(`/providers/${providerId}/games${query}`)
      .then((result) => {
        setGames(result.data?.games || []);
        setMessage("");
      })
      .catch((error) => {
        setGames([]);
        setMessage(error.message);
      });
  }, [providerId, category]);

  const fallbackNames = categoryFallbackNames[category] || [title, "CARD", "IMG", "LIST", "ITEM"];
  const visibleGames = games.length
    ? games
    : fallbackNames.map((name, index) => ({
        gameId: `${category || title.toLowerCase()}-${index + 1}`,
        name,
      }));

  async function launchGame(game) {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    try {
      const result = await apiRequest(`/providers/${providerId}/launch-game`, {
        method: "POST",
        body: JSON.stringify({ gameId: game.gameId }),
      });
      setMessage(result.data?.launch?.launchUrl || "Provider launch response received");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      {message ? <p className="psd-status">{message}</p> : null}
      <div className="psd-card-grid">
        {visibleGames.map((game) => (
          <ClickableCard
            key={game.gameId}
            label={game.name}
            subtitle={game.providerName || ""}
            buttonLabel={t("play")}
            onOpen={() => launchGame(game)}
          />
        ))}
      </div>
    </>
  );
}

function SportsOdds({ providerId }) {
  const [matches, setMatches] = useState([]);
  const [message, setMessage] = useState("");
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    apiRequest(`/matches/provider/${providerId}`)
      .then((result) => {
        setMatches(result.data?.matches || []);
        setMessage("");
      })
      .catch((error) => {
        setMatches([]);
        setMessage(error.message);
      });
  }, [providerId]);

  const rows = useMemo(
    () =>
      matches.map((match) => ({
        ...match,
        homeOdds: match.odds?.home ?? "-",
        drawOdds: match.odds?.draw ?? "-",
        awayOdds: match.odds?.away ?? "-",
      })),
    [matches]
  );

  async function placeBet(match, selectionKey, odds) {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    try {
      const result = await apiRequest("/bets/place", {
        method: "POST",
        body: JSON.stringify({
          providerId,
          matchId: match.matchId,
          matchName: match.match,
          selectionKey,
          selectionLabel: selectionKey.toUpperCase(),
          odds,
          stake: 1,
        }),
      });
      setMessage(result.message || "Bet request sent to backend provider bridge");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      {message ? <p className="psd-status">{message}</p> : null}
      <div className="psd-table-wrap">
        <table className="psd-table">
          <thead>
            <tr>
              {["Time", "League", "Match", "1", "X", "2", "Status"].map((heading) => (
                <th key={heading}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((match) => (
              <tr key={match.matchId}>
                <td>{match.time}</td>
                <td>{match.league}</td>
                <td>{match.match}</td>
                <td>
                  <button type="button" onClick={() => placeBet(match, "home", match.homeOdds)}>
                    {match.homeOdds}
                  </button>
                </td>
                <td>
                  <button type="button" onClick={() => placeBet(match, "draw", match.drawOdds)}>
                    {match.drawOdds}
                  </button>
                </td>
                <td>
                  <button type="button" onClick={() => placeBet(match, "away", match.awayOdds)}>
                    {match.awayOdds}
                  </button>
                </td>
                <td>{match.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function WalletPanel({ wallet }) {
  const { t } = useI18n();

  if (!wallet.isLoggedIn) {
    return (
      <div className="psd-wallet-page">
        <span>LOGIN REQUIRED</span>
        <span>Wallet is available after login.</span>
      </div>
    );
  }

  return (
    <div className="psd-wallet-page">
      <strong>Available Balance {wallet.balance === null ? "--" : `$${wallet.balance.toFixed(2)}`}</strong>
      <button type="button">{t("deposit")}</button>
      <button type="button">{t("withdraw")}</button>
      <span>{t("transactions")}</span>
    </div>
  );
}
