# Requirements Document

## Introduction

This document defines the requirements for a complete UI redesign of the APC BET React sportsbook/casino platform. The redesign transforms the existing dark-blue enterprise dashboard aesthetic into a modern Asian sportsbook style inspired by platforms such as E2BET, W88, BK8, and 1xBet. The redesign must preserve all existing routing, state management, API calls, and betting logic while replacing every visual layer with a premium, compact, image-focused layout using soft gray backgrounds, green accents, floating sidebars, hero banners, casino game grids, and smooth hover animations. The tech stack remains ReactJS + JSX + CSS (no new libraries).

---

## Glossary

- **UI**: User Interface — the visual and interactive layer of the application.
- **MainLayout**: The root layout component (`MainLayout.jsx`) that wraps all pages and renders the sidebar, top navbar, main content area, and bet slip panel.
- **Sidebar**: The floating left icon-based navigation panel visible on all pages.
- **Navbar**: The compact horizontal top bar containing the logo, navigation links, login/sign-up buttons, and language selector.
- **HeroBanner**: The large full-width promotional image slider displayed at the top of the Home page.
- **CategoryTabs**: The horizontal scrollable row of category pills (e.g., Sports, Casino, Live, Slots) below the hero banner.
- **GameGrid**: The responsive grid of casino/game cards displayed on the Home page.
- **GameCard**: An individual image-focused card in the GameGrid with hover glow and scale effects.
- **MatchCard**: The component rendering a single sports match with team names, odds buttons, and live status.
- **BetSlip**: The panel (desktop right column or mobile bottom drawer) that holds selected bets, stake input, and place-bet action.
- **BetHistory**: The page/component showing past bets in a table or card list.
- **OddsButton**: A clickable button displaying a market label and odds value for a match outcome.
- **Theme**: The global visual design system — colors, typography, spacing, shadows, and animation tokens.
- **Green_Accent**: The primary brand color `#16a34a` (green) used for active states, CTAs, and highlights.
- **Soft_Gray**: The base background color `#f0f2f5` used for page backgrounds.
- **Card_Surface**: The elevated card background color `#ffffff` with `box-shadow: 0 2px 12px rgba(0,0,0,0.08)`.
- **Dark_Surface**: The dark panel background `#1a1f2e` used for the sidebar and navbar.
- **Responsive_Breakpoint**: The mobile breakpoint at `768px` width below which the layout switches to a single-column mobile view.

---

## Requirements

### Requirement 1: Global Theme and Design Tokens

**User Story:** As a player, I want the platform to look like a premium modern Asian sportsbook, so that I feel confident and engaged when placing bets.

#### Acceptance Criteria

1. THE UI SHALL use `#f0f2f5` (Soft_Gray) as the default page background color for all main content areas.
2. THE UI SHALL use `#16a34a` (Green_Accent) as the primary action color for buttons, active states, badges, and highlights.
3. THE UI SHALL use `#1a1f2e` (Dark_Surface) as the background for the Sidebar and Navbar.
4. THE UI SHALL apply `border-radius: 12px` or greater to all Card_Surface elements, game cards, and panel containers.
5. THE UI SHALL apply `box-shadow: 0 2px 12px rgba(0,0,0,0.08)` or stronger to all elevated Card_Surface elements.
6. THE UI SHALL use the font stack `'Inter', 'Segoe UI', Arial, sans-serif` for all text.
7. WHEN a user hovers over any interactive card or button, THE UI SHALL apply a smooth CSS transition of `0.2s ease` or faster.
8. THE UI SHALL NOT use large empty dark rectangles, plain white admin-style panels, or enterprise dashboard aesthetics anywhere in the layout.

---

### Requirement 2: Floating Left Mini-Sidebar

**User Story:** As a player, I want a compact icon-based sidebar, so that I can navigate between sections without losing screen space.

#### Acceptance Criteria

1. THE Sidebar SHALL be positioned as a fixed left panel with a width of `64px` on desktop (collapsed icon-only mode).
2. THE Sidebar SHALL display navigation icons for: Home, Sports, Live, Casino, Wallet, and Bet History.
3. WHEN a user hovers over a Sidebar icon, THE Sidebar SHALL display a tooltip label next to the icon.
4. WHEN a user clicks a Sidebar icon, THE MainLayout SHALL navigate to the corresponding route without a full page reload.
5. THE Sidebar SHALL highlight the icon corresponding to the currently active route using Green_Accent color.
6. WHEN the viewport width is below the Responsive_Breakpoint, THE Sidebar SHALL collapse to hidden and be accessible via a hamburger menu button in the Navbar.
7. THE Sidebar SHALL use Dark_Surface as its background and render above the main content with `z-index: 100` or higher.
8. THE Sidebar SHALL NOT display text labels in its default collapsed state on desktop.

---

### Requirement 3: Compact Top Navbar

**User Story:** As a player, I want a clean top navigation bar, so that I can quickly access login, registration, and language options.

#### Acceptance Criteria

1. THE Navbar SHALL be positioned as a sticky top bar with a height of no more than `60px`.
2. THE Navbar SHALL display the APC BET logo on the left side.
3. THE Navbar SHALL display a "Login" button and a "Sign Up" button on the right side.
4. THE Navbar SHALL display a language selector button (e.g., "EN 🌐") on the right side.
5. WHEN a user clicks the "Login" button, THE Navbar SHALL navigate to the `/login` route.
6. WHEN a user clicks the "Sign Up" button, THE Navbar SHALL navigate to the `/register` route.
7. THE Navbar SHALL use Dark_Surface as its background with a subtle bottom border.
8. WHEN the viewport width is below the Responsive_Breakpoint, THE Navbar SHALL display a hamburger menu icon that toggles the mobile Sidebar.
9. THE Navbar SHALL NOT display a full horizontal navigation link row (those links belong in the Sidebar).

---

### Requirement 4: Hero/Promo Banner Slider

**User Story:** As a player, I want a large promotional banner at the top of the home page, so that I can see current promotions and be encouraged to bet.

#### Acceptance Criteria

1. THE HeroBanner SHALL display a full-width image slider with a minimum height of `280px` on desktop.
2. THE HeroBanner SHALL cycle through the existing banner images located in `/public/banner/` (1.png, 2.png, 3.png, apcbet.png).
3. WHEN the HeroBanner is displayed, THE HeroBanner SHALL auto-advance to the next slide every `4000ms`.
4. THE HeroBanner SHALL display left and right arrow navigation buttons for manual slide control.
5. THE HeroBanner SHALL display dot indicators at the bottom showing the current slide position.
6. THE HeroBanner SHALL display a promotional overlay text (e.g., "Welcome Bonus 150%") and a CTA button on each slide.
7. THE HeroBanner SHALL apply `border-radius: 16px` and render with a smooth fade or slide transition between images.
8. WHEN the viewport width is below the Responsive_Breakpoint, THE HeroBanner SHALL reduce its height to a minimum of `180px` and maintain full width.

---

### Requirement 5: Horizontal Category Tabs

**User Story:** As a player, I want horizontal category pills below the banner, so that I can quickly filter content by sport or game type.

#### Acceptance Criteria

1. THE CategoryTabs SHALL render as a horizontally scrollable row of pill-shaped buttons below the HeroBanner.
2. THE CategoryTabs SHALL include at minimum the following categories: Sports, Live, Casino, Slots, Cockfight, Promotions.
3. WHEN a user clicks a CategoryTab pill, THE CategoryTabs SHALL highlight the selected pill with Green_Accent background and white text.
4. THE CategoryTabs SHALL display an icon or emoji alongside each category label.
5. WHEN the viewport width is below the Responsive_Breakpoint, THE CategoryTabs SHALL allow horizontal scroll without showing a scrollbar.
6. THE CategoryTabs SHALL use a Card_Surface background with rounded corners and a subtle shadow.

---

### Requirement 6: Casino Game Grid

**User Story:** As a player, I want a visually rich game grid, so that I can browse and select casino games quickly.

#### Acceptance Criteria

1. THE GameGrid SHALL render as a responsive CSS grid with a minimum card width of `160px` and auto-fill columns.
2. THE GameGrid SHALL display at least 6 GameCard items on the Home page.
3. THE GameCard SHALL be image-focused with the game image occupying at least `70%` of the card height.
4. THE GameCard SHALL display the game name and a short tag (e.g., "RTP 96.5%", "Hot", "New") below the image.
5. WHEN a user hovers over a GameCard, THE GameCard SHALL scale to `1.05` and apply a green glow `box-shadow: 0 0 16px rgba(22,163,74,0.4)`.
6. THE GameCard SHALL apply `border-radius: 12px`, Card_Surface background, and a soft shadow in its default state.
7. WHEN a user clicks a GameCard, THE GameGrid SHALL navigate to the corresponding game route or the `/sports` route as a fallback.
8. THE GameCard SHALL NOT display large text blocks or descriptions — only image, name, and tag.

---

### Requirement 7: Sports Match Cards

**User Story:** As a player, I want compact match cards with clear odds, so that I can quickly select bets without reading long descriptions.

#### Acceptance Criteria

1. THE MatchCard SHALL display the league name, home team, away team, match time/status, and three odds buttons (Home, Draw, Away) in a compact layout.
2. WHEN a match has `isLive: true`, THE MatchCard SHALL display a red "LIVE" badge and the current score.
3. WHEN a user clicks an OddsButton, THE MatchCard SHALL call the `onSelectBet` callback with the match name, selection label, and odds value.
4. WHEN a user hovers over an OddsButton, THE OddsButton SHALL change its border color to Green_Accent and apply a subtle background highlight.
5. THE MatchCard SHALL use Card_Surface background, `border-radius: 12px`, and a soft shadow.
6. WHEN the viewport width is below the Responsive_Breakpoint, THE MatchCard SHALL stack the odds buttons in a 3-column grid below the team names.
7. THE MatchCard SHALL display a favorite toggle (star icon) that persists selection to `localStorage`.

---

### Requirement 8: Bet Slip Panel

**User Story:** As a player, I want a clean bet slip panel, so that I can review my selections and place bets efficiently.

#### Acceptance Criteria

1. THE BetSlip SHALL render as a fixed right-side panel of `300px` width on desktop when bets are present.
2. THE BetSlip SHALL display each selected bet with the match name, selection, and odds value.
3. THE BetSlip SHALL display a stake input field, total odds, and possible win amount.
4. WHEN a user clicks "Place Bet" with a valid stake and at least one selection, THE BetSlip SHALL save the bet to `localStorage` and clear the slip.
5. WHEN a user clicks "Remove" on a bet item, THE BetSlip SHALL remove that item from the slip without affecting other selections.
6. WHEN the viewport width is below the Responsive_Breakpoint, THE BetSlip SHALL render as a bottom drawer that slides up when bets are added.
7. THE BetSlip SHALL use Dark_Surface background with Green_Accent for the "Place Bet" CTA button.
8. IF the stake input is empty or zero, THEN THE BetSlip SHALL disable the "Place Bet" button visually (reduced opacity).

---

### Requirement 9: Bet History Page

**User Story:** As a player, I want to view my past bets in a clean list, so that I can track my betting activity.

#### Acceptance Criteria

1. THE BetHistory SHALL display all bets stored in `localStorage` under the key `"bets"`.
2. THE BetHistory SHALL provide filter tabs for: ALL, PENDING, WON, LOST.
3. WHEN a user selects a filter tab, THE BetHistory SHALL display only bets matching the selected status.
4. THE BetHistory SHALL display each bet with: date, match name, pick, odds, stake, possible win, and status badge.
5. WHEN no bets match the active filter, THE BetHistory SHALL display an empty state message.
6. WHEN the viewport width is below the Responsive_Breakpoint, THE BetHistory SHALL render bets as stacked cards instead of a table.
7. THE BetHistory SHALL use Card_Surface background for each bet row/card with Green_Accent for "WON" status badges.

---

### Requirement 10: Login and Register Pages

**User Story:** As a new or returning player, I want clean auth forms, so that I can log in or create an account without friction.

#### Acceptance Criteria

1. THE Login page SHALL display a centered card with username and password fields and a "Login" button.
2. THE Register page SHALL display a centered card with username, phone, email, password, and confirm password fields and a "Register" button.
3. THE Login and Register pages SHALL use Dark_Surface as the card background with Green_Accent for the submit button.
4. WHEN a user submits the Login form, THE Login page SHALL call the existing auth API endpoint and handle the response.
5. WHEN a user submits the Register form, THE Register page SHALL call the existing auth API endpoint and handle the response.
6. IF an auth API call fails, THEN THE Login or Register page SHALL display an inline error message below the form.
7. THE Login and Register pages SHALL apply `border-radius: 16px` to the form card and a strong `box-shadow`.

---

### Requirement 11: Wallet Page

**User Story:** As a player, I want a clean wallet page, so that I can view my balance and manage funds.

#### Acceptance Criteria

1. THE Wallet page SHALL display the player's available balance prominently in a Card_Surface panel.
2. THE Wallet page SHALL display deposit and withdrawal action buttons styled with Green_Accent.
3. THE Wallet page SHALL use Soft_Gray as the page background and Card_Surface for balance panels.
4. THE Wallet page SHALL display a transaction history section (even if empty) with a placeholder message.

---

### Requirement 12: Mobile Responsive Layout

**User Story:** As a mobile player, I want the platform to work well on small screens, so that I can bet from my phone.

#### Acceptance Criteria

1. WHEN the viewport width is below the Responsive_Breakpoint (768px), THE MainLayout SHALL hide the left Sidebar and right BetSlip panel.
2. WHEN the viewport width is below the Responsive_Breakpoint, THE MainLayout SHALL display a bottom navigation bar or hamburger menu for navigation.
3. WHEN the viewport width is below the Responsive_Breakpoint, THE GameGrid SHALL reduce to a 2-column layout.
4. WHEN the viewport width is below the Responsive_Breakpoint, THE HeroBanner SHALL maintain full width with reduced height.
5. WHEN the viewport width is below the Responsive_Breakpoint and bets are present, THE BetSlip SHALL be accessible via a sticky bottom drawer.
6. THE MainLayout SHALL NOT display horizontal scrollbars on mobile viewports.

---

### Requirement 13: Preserved Routing and Functionality

**User Story:** As a developer, I want all existing routes and logic to remain intact, so that the redesign does not break any working features.

#### Acceptance Criteria

1. THE AppRoutes SHALL preserve all existing routes: `/`, `/sports`, `/history`, `/login`, `/register`, `/wallet`.
2. THE MainLayout SHALL continue to pass `handleAddBet`, `bets`, and `setBets` via React Router `Outlet` context to child routes.
3. THE BetSlip SHALL continue to read and write bets to `localStorage` using the existing key `"bets"`.
4. THE Matches page SHALL continue to call `onSelectBet` when an odds button is clicked, passing the correct match, selection, and odds data.
5. THE BetHistory page SHALL continue to read bets from `localStorage` and support the ALL/PENDING/WON/LOST filter tabs.
6. THE Login and Register pages SHALL remain accessible at their existing routes without requiring authentication.
7. IF any existing import path changes during the redesign, THEN THE AppRoutes and all parent components SHALL be updated to reflect the new paths.
