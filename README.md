# Priyal Patil - Cloud & DevOps Engineer Portfolio

A modern, responsive portfolio website showcasing cloud engineering expertise, built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Modern Animations**: Floating clouds, typing effects, and smooth scrolling
- **Professional Sections**: Hero, About, Skills, Projects, Experience, Blog, Contact
- **Interactive Elements**: Project filtering, contact form, navigation
- **Performance Optimized**: Built with Vite for fast development and production builds

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Extract the project files** to your desired directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── layout/     # Navigation, layout components
│   │   │   ├── sections/   # Page sections (Hero, About, etc.)
│   │   │   └── ui/         # Base UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities and configurations
│   │   ├── pages/          # Page components
│   │   └── main.tsx        # Application entry point
│   └── index.html          # HTML template
├── server/                 # Backend Express server
│   ├── index.ts            # Server entry point
│   ├── routes.ts           # API routes
│   └── vite.ts             # Vite integration
├── shared/                 # Shared types and schemas
└── package.json            # Dependencies and scripts
```

## 🛠 Available Scripts

- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking

## 🎨 Customization

### Personal Information
Update your details in these files:
- `client/src/components/sections/hero.tsx` - Name, title, introduction
- `client/src/components/sections/about.tsx` - About me content
- `client/src/components/sections/contact.tsx` - Contact information
- `client/src/components/sections/experience.tsx` - Work experience
- `client/src/components/sections/projects.tsx` - Portfolio projects

### Styling
- **Colors**: Modify CSS variables in `client/src/index.css`
- **Theme**: Adjust color scheme in `tailwind.config.ts`
- **Fonts**: Update font imports in `client/index.html`

### Resume Download
Place your resume PDF in the `public/` folder and update the link in:
- `client/src/components/sections/hero.tsx` (Download Resume button)

## 🌐 Deployment Options

### Option 1: Static Site Deployment
For platforms like Netlify, Vercel, or GitHub Pages:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to your hosting platform

### Option 2: Full-Stack Deployment
For platforms supporting Node.js (Heroku, Railway, etc.):

1. **Set environment variables** if needed
2. **Deploy the entire project** with Node.js runtime
3. **The server will automatically serve the built frontend**

### Option 3: GitHub Pages
1. **Create a GitHub repository** and push your code
2. **Enable GitHub Pages** in repository settings
3. **Choose "GitHub Actions"** as the source
4. **The workflow will automatically build and deploy**

## 🔧 Environment Variables

For production deployment, you may need:

```bash
# Optional: Database connection (if using database features)
DATABASE_URL=your_database_url

# Optional: Email service (for contact form)
EMAIL_SERVICE_API_KEY=your_email_api_key

# Production port (automatically set by most hosting platforms)
PORT=5000
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Removes unused code in production
- **Asset Optimization**: Images and fonts are optimized
- **CSS Purging**: Unused CSS is removed in production
- **Caching**: Optimized caching headers for static assets

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Support

If you encounter any issues:

1. **Check the console** for error messages
2. **Ensure all dependencies** are installed correctly
3. **Verify Node.js version** (18+ required)
4. **Clear browser cache** and try again

## 🔄 Updates

To update the project with new features:

1. **Backup your customizations**
2. **Pull latest changes** if using version control
3. **Run `npm install`** to update dependencies
4. **Test thoroughly** before deploying

---

**Built with passion for cloud technologies** 💙

For questions or support, please reach out through the contact form on the website.