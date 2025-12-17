# Mapbox Expo Assignment

A React Native application built with **Expo 54** and **Mapbox**, demonstrating a real estate property map with filtering, routing, and a clean, maintainable architecture.

## 📱 Features

*   **Interactive Map**: Powered by `@rnmapbox/maps`.
*   **Property Markers**: Custom price badges with interaction handling.
*   **Filtering System**:
    *   Dropdown for location (e.g., Riyadh).
    *   Toggle groups for Property Status (Rent/Sale) and Type (Plots/Deals).
    *   Time-based filtering (Last 24h, 3 days, etc.).
*   **User Location**: Real-time user location tracking with permission handling.
*   **Account Management**: A clean profile screen with reusable components.

## 🛠 Tech Stack

*   **Framework**: [React Native](https://reactnative.dev/) (0.81) & [Expo](https://expo.dev/) (SDK 54)
*   **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction) (v6) - File-based routing.
*   **Maps**: [@rnmapbox/maps](https://github.com/rnmapbox/maps) (v10)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Icons**: [@expo/vector-icons](https://icons.expo.fyi/)

## 📂 Project Structure

The project follows a **Feature-First** and **Controller-View** architecture:

```
src/
├── app/                  # Expo Router pages (Navigation)
│   ├── (tabs)/           # Tab navigation layout
│   └── _layout.tsx       # Root layout
├── components/           # Reusable UI components
│   ├── account/          # Account screen specific components
│   └── map/              # Map screen specific components
├── constants/            # Global constants (Colors.ts)
├── screens/              # Screen Logic & Implementation
│   └── map/
│       ├── MapScreen.tsx # View Component
│       └── useMapScreenController.ts # Logic Controller (Hook)
```

## 🚀 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (LTS recommended)
*   [Yarn](https://yarnpkg.com/)
*   [Expo Go](https://expo.dev/go) app on your device (or Simulator)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yahyabagia/mapbox-expo-assignment.git
    cd mapbox-expo-assignment
    ```

2.  **Install dependencies**:
    ```bash
    yarn install
    ```

3.  **Mapbox Configuration**:
    *   You need a Mapbox Access Token.
    *   Create a `.env` file (or set it in your environment):
        ```env
        EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=pk.eyJ1...
        ```

4.  **Run the app**:
    ```bash
    yarn start
    ```
    *   Press `i` for iOS Simulator.
    *   Press `a` for Android Emulator.
    *   Scan the QR code with Expo Go.

## 📸 Screenshots

| Map View | Property Details | Account Screen |
|:---:|:---:|:---:|
| ![Map Screen](/screenshots/1.png) | ![Property Details](/screenshots/2.png) | ![Account Screen](./screenshots/3.png) |


## 🎥 Demo

| Demo |
|:---:|
| ![Demo](/screenshots/demo.gif) |
