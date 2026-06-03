import React from "react";
import {
  HomeGrid,
  HomeSection,
  ProviderCard
} from "../../sportsbook/components/HomeSection";

const tableGames = [
  {
    id: "baccarat-table",
    name: "Baccarat",
    logo: "BAC",
    label: "Table Game",
    platform: "Desktop",
    subtitle: "Elegant card game",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/baccarat"
  },
  {
    id: "roulette-table",
    name: "Roulette",
    logo: "ROL",
    label: "Wheel Game",
    platform: "Desktop",
    subtitle: "European and American",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/roulette"
  },
  {
    id: "blackjack-table",
    name: "Blackjack",
    logo: "BJ",
    label: "Card Game",
    platform: "Desktop",
    subtitle: "Classic 21 game",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/blackjack"
  },
  {
    id: "poker-table",
    name: "Poker",
    logo: "PKR",
    label: "Table Game",
    platform: "Desktop",
    subtitle: "Texas Hold'em and more",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/poker"
  },
  {
    id: "sic-bo",
    name: "Sic Bo",
    logo: "SB",
    label: "Dice Game",
    platform: "Desktop",
    subtitle: "Ancient Chinese dice game",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/sic-bo"
  },
  {
    id: "craps",
    name: "Craps",
    logo: "CRP",
    label: "Dice Game",
    platform: "Desktop",
    subtitle: "Exciting dice rolling action",
    image: "https://images.unsplash.com/photo-1606167668584-87a9a9d5026d?q=80&w=900&auto=format&fit=crop",
    path: "/table/craps"
  }
];

export default function Table() {
  return (
    <div className="home-page">
      <HomeSection
        title="Table Games"
        subtitle="Classic casino table games with premium graphics and smooth gameplay."
      >
        <HomeGrid variant="provider">
          {tableGames.map((game) => (
            <ProviderCard key={game.id} provider={game} />
          ))}
        </HomeGrid>
      </HomeSection>
    </div>
  );
}