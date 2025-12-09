# PWA E-Commerce Store

A modern, offline-capable E-Commerce Progressive Web App (PWA) built with React and Vite. This application demonstrates PWA capabilities including offline access, installability, and push notifications.

![App Icon](./public/pwa-192x192.png)

## Features

- 🛍️ **Product Browsing**: Browse a curated list of products with details.
- 🛒 **Shopping Cart**: Manage items, adjust quantities, and checkout.
- 📱 **PWA Installable**: Install the app on your home screen for a native-like experience.
- 🔌 **Offline Support**: Works without an internet connection using Service Workers and Cache API.
- 🔔 **Notifications**: Local push notifications for "Add to Cart" and "Order Placed" events.
- 🎨 **Premium UI**: Modern, responsive design with glassmorphism effects and smooth animations.

## Tech Stack

- **Framework**: React (Vite)
- **Styling**: Vanilla CSS (Custom Properties, Responsive Grid/Flexbox)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **PWA**: Vite Plugin PWA (Workbox)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository (or download source).
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

### Build & Preview

To test PWA features (Service Workers require a production build or specific dev config), build and preview:

```bash
npm run build
npm run preview
```

## PWA Features Testing

1. **Install App**: Look for the install icon in your browser's address bar (Chrome/Edge).
2. **Offline Mode**:
   - Open DevTools (F12) -> Application -> Service Workers.
   - Check "Offline".
   - Refresh the page. The app should still load and function.
3. **Notifications**:
   - Click "Add to Cart" or "Checkout".
   - Allow notification permissions when prompted.
   - You should see system notifications appear.

## Project Structure

```
src/
├── components/     # UI Components (Navbar, ProductList, Cart, etc.)
├── context/        # React Context (Cart state management)
├── data/           # Mock product data
├── App.jsx         # Main application layout and routing
├── main.jsx        # Entry point and Service Worker registration
└── index.css       # Global styles and variables
```

## Deployment

Ready to deploy on Vercel or Netlify.

**Netlify/Vercel**:
- Build Command: `npm run build`
- Publish Directory: `dist`
