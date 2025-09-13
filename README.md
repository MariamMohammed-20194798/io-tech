# IO-TECH Project

A modern, multilingual web application built with Next.js frontend and Strapi CMS backend.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Multilingual Support**: Arabic (RTL) and English (LTR) with next-intl
- **Dark Theme**: Modern dark brown, white, and black color scheme
- **State Management**: Redux Toolkit for application state
- **Form Validation**: Formik with Yup validation
- **Content Management**: Strapi CMS for dynamic content
- **Performance Optimized**: SSG/SSR with loading states

## 📁 Project Structure

```
io-tech/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/[locale]/    # Localized app router pages
│   │   ├── components/      # React components
│   │   │   ├── Header/      # Navigation component
│   │   │   ├── Hero/        # Hero slider section
│   │   │   ├── Team/        # Team members section
│   │   │   ├── Clients/     # Client showcase & testimonials
│   │   │   └── Footer/      # Footer with newsletter subscription
│   │   ├── lib/
│   │   │   ├── redux/       # Redux store and slices
│   │   │   ├── api/         # API utilities
│   │   │   └── types/       # TypeScript types
│   │   ├── messages/        # Internationalization files
│   │   │   ├── en.json      # English translations
│   │   │   └── ar.json      # Arabic translations
│   │   ├── i18n/           # Next-intl configuration
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── ...
├── backend/                # Strapi CMS
│   ├── config/            # Strapi configuration
│   ├── src/
│   │   ├── api/           # API routes and controllers
│   │   └── ...
│   └── ...
└── README.md
```

## 🛠️ Technology Stack

### Frontend

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework
- **Redux Toolkit** - State management
- **next-intl** - Internationalization
- **Formik + Yup** - Form handling and validation
- **React Hook Form** - Alternative form handling

### Backend

- **Strapi 5** - Headless CMS
- **SQLite** - Database (default, can be changed)
- **TypeScript** - Type safety

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ (LTS)
- pnpm (recommended) or npm

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start Strapi in development mode:

   ```bash
   npm run develop
   ```

4. Open [http://localhost:1337/admin](http://localhost:1337/admin) to access the Strapi admin panel

5. Create your admin user account on first run

## 📱 Components Overview

### Header Navigation

- Responsive navbar with logo
- Services dropdown menu
- Search functionality
- Language toggle (AR/EN)
- Mobile-friendly hamburger menu

### Hero Section

- Image/video slider with auto-play
- Smooth transitions and animations
- Call-to-action buttons
- Multilingual content

### Team Section

- Team member cards with hover effects
- Social media links
- Grayscale to color image transitions
- Bio information overlay

### Clients Section

- Client logo showcase
- Rotating testimonials
- Responsive grid layout
- Hover animations

### Footer

- Newsletter subscription with validation
- Social media links
- Contact information
- Legal links
- Multilingual support

## 🌐 Internationalization

The application supports:

- **English (EN)** - Left-to-right (LTR)
- **Arabic (AR)** - Right-to-left (RTL)

Translation files are located in `frontend/src/messages/`:

- `en.json` - English translations
- `ar.json` - Arabic translations

## 🎨 Design System

### Color Palette

- **Primary Background**: `#000000` (Black)
- **Text Color**: `#ffffff` (White)
- **Accent Color**: `#8b4513` (Brown)
- **Secondary Brown**: `#a0522d` (Light Brown)
- **Dark Brown**: `#654321`

### Typography

- **Primary Font**: Geist Sans
- **Mono Font**: Geist Mono

## 📡 API Integration

The frontend connects to Strapi for:

- Hero slider content
- Team member information
- Client data and testimonials
- Newsletter subscriptions
- Dynamic page content

## 🔧 Development

### Available Scripts

#### Frontend

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

#### Backend

- `npm run develop` - Start Strapi in development mode
- `npm run start` - Start Strapi in production mode
- `npm run build` - Build Strapi admin panel
- `npm run strapi` - Run Strapi CLI commands

## 🚀 Deployment

### Frontend (Vercel recommended)

```bash
cd frontend
pnpm build
```

### Backend (Strapi Cloud or VPS)

```bash
cd backend
npm run build
npm start
```

## 📝 Content Types (Strapi)

The following content types should be created in Strapi:

- **Pages** - Dynamic page content
- **Services** - Service information
- **Team Members** - Team member profiles
- **Blog Posts** - Blog articles
- **Clients** - Client information and testimonials
- **Subscribers** - Newsletter email subscribers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ using Next.js and Strapi**
# io-tech
