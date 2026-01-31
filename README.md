# Fever - React Frontend

A modern, attractive e-commerce UI built with React, Vite, and Tailwind CSS.

## Features

- **Multi-page Navigation**: Home, About, Categories, Deals, and Contact pages
- **Search Functionality**: Integrated search bar with icon
- **Filter System**: Category and price range filters
- **Color Scheme**: Primary (#e7884f), Secondary (#98041f) with gradient effects
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS
- **Spacious Image Galleries**: Multiple image display sections on the home page

## Tech Stack

- **React 19.2** - UI library
- **Vite 7.3** - Build tool and dev server
- **React Router 7.12** - Client-side routing
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **PostCSS & Autoprefixer** - CSS processing

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

Dependencies are already installed. If needed, run:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173)

### Build

Create a production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Navigation bar with routing
│   ├── Footer.jsx       # Footer with links
│   ├── SearchBar.jsx    # Search functionality
│   └── FilterBar.jsx    # Category and price filters
├── pages/
│   ├── Home.jsx         # Home page with image galleries
│   ├── About.jsx        # About page
│   ├── Categories.jsx   # Categories listing
│   ├── Deals.jsx        # Special deals and offers
│   └── Contact.jsx      # Contact form
├── App.jsx              # Main app with routing
├── main.jsx             # Entry point
└── index.css            # Tailwind imports and global styles
```

## Color Palette

- **Primary**: #e7884f (Warm Orange)
- **Secondary**: #98041f (Deep Red)
- **Gradients**: Multiple gradient combinations for backgrounds and buttons

## Notes

- Image placeholders are used throughout the UI. Replace these with actual product images as needed.
- The search and filter functionality logs to console - integrate with your backend API as required.
- Contact form submission currently shows an alert - connect to your email service or backend.

## License

This project is private and proprietary.

