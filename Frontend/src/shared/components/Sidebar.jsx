import { NavLink } from "react-router-dom";
import {
  BadgeDollarSign,
  Bird,
  Home,
  PanelsTopLeft,
  Rocket,
  Trophy,
  Wallet,
  CircleDollarSign,
} from "lucide-react";

const menuItems = [
  { label: "Home", path: "/", Icon: Home },
  { label: "Sports", path: "/sports", Icon: Trophy },
  { label: "Casino", path: "/casino", Icon: BadgeDollarSign },
  { label: "Slots", path: "/slots", Icon: PanelsTopLeft },
  { label: "Crash", path: "/crash", Icon: Rocket },
  { label: "Cockfight", path: "/cockfight", Icon: Bird },
  { label: "Lottery", path: "/lottery", Icon: CircleDollarSign },
  { label: "Wallet", path: "/wallet", Icon: Wallet },
];

export default function Sidebar({ isOpen = false, onNavigate }) {
  return (
    <aside className={`psd-sidebar${isOpen ? " is-open" : ""}`} aria-label="Main navigation">
      <nav className="sidebar-menu">
        {menuItems.map(({ label, path, Icon }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
            onClick={onNavigate}
          >
            <Icon size={22} strokeWidth={2.3} />
            <small>{label}</small>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
