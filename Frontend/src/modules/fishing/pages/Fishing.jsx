import React from "react";
import {
  HomeGrid,
  HomeSection,
  ProviderCard
} from "../../sportsbook/components/HomeSection";

const fishingGames = [
  {
    id: "golden-fish",
    name: "Golden Fish",
    logo: "GF",
    label: "Fishing Game",
    platform: "Desktop",
    subtitle: "Catch golden treasures",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=900&auto=format&fit=crop",
    path: "/fishing/golden-fish"
  },
  {
    id: "ocean-king",
    name: "Ocean King",
    logo: "OK",
    label: "Fishing Game",
    platform: "Desktop",
    subtitle: "Rule the underwater kingdom",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=900&auto=format&fit=crop",
    path: "/fishing/ocean-king"
  },
  {
    id: "fishing-war",
    name: "Fishing War",
    logo: "FW",
    label: "Fishing Game",
    platform: "Desktop",
    subtitle: "Battle for the biggest catch",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=900&auto=format&fit=crop",
    path: "/fishing/war"
  },
  {
    id: "deep-sea",
    name: "Deep Sea",
    logo: "DS",
    label: "Fishing Game",
    platform: "Desktop",
    subtitle: "Explore the ocean depths",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=900&auto=format&fit=crop",
    path: "/fishing/deep-sea"
  }
];

export default function Fishing() {
  return (
    <div className="home-page">
      <HomeSection
        title="Fishing Games"
        subtitle="Relaxing fishing action with exciting bonuses and jackpots."
      >
        <HomeGrid variant="provider">
          {fishingGames.map((game) => (
            <ProviderCard key={game.id} provider={game} />
          ))}
        </HomeGrid>
      </HomeSection>
    </div>
  );
}