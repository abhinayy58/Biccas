# Taskio Dashboard

A modern, responsive productivity and task management web application built with React, Vite, and Tailwind CSS. Taskio helps users organize, manage, and track their daily work tasks efficiently with an intuitive interface and powerful features.

## 🚀 Features

### Pages & Sections

#### **Home Page** (`/`)
- Eye-catching banner with call-to-action buttons
- Feature highlights showcasing key capabilities
- Ratings and testimonials from satisfied users
- Company logos and social proof
- Newsletter subscription section

#### **Product Page** (`/product`)
- Detailed product overview and benefits
- Feature showcase with descriptions
- Pricing plans comparison
- Integration partners display

#### **FAQ Page** (`/faq`)
- Comprehensive accordion-style FAQ section
- 10+ common questions and answers
- Contact support CTA section
- Smooth expand/collapse interactions

#### **Blog Page** (`/blog`)
- Blog post grid layout (responsive: 1-3 columns)
- Category filtering system
- Blog post cards with images, authors, and read time
- Newsletter subscription section
- 6 sample blog posts with different categories

#### **About Page** (`/about`)
- Company story and mission statement
- Core values section with icons
- Company journey timeline with milestones
- Team member gallery
- Key statistics (users, countries, uptime, support)
- Call-to-action buttons

#### **Login Page** (`/login`)
- Professional login form
- Email and password fields
- Password visibility toggle
- Remember me option
- Forgot password link
- Social login (Google, Facebook)

### Modular Component Architecture

All pages are built with reusable, modular components for better maintainability and scalability:

**FAQ Components:**
- `FAQHeader` - Header section
- `FAQAccordion` - Accordion container
- `FAQItem` - Individual accordion item
- `FAQContactSection` - Contact support section

**Blog Components:**
- `BlogHeader` - Header section
- `BlogCategoryFilter` - Category filter buttons
- `BlogGrid` - Blog posts grid layout
- `BlogCard` - Individual blog post card
- `NewsletterSection` - Newsletter subscription

**About Components:**
- `AboutHeader` - Header section
- `StorySection` - Company story with image
- `ValuesSection` - Values grid container
- `ValueCard` - Individual value card
- `TimelineSection` - Timeline/journey
- `TimelineItem` - Individual milestone
- `TeamSection` - Team members grid
- `TeamCard` - Individual team member
- `StatsSection` - Statistics display
- `CTASection` - Call-to-action buttons

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.2.0
- **Build Tool:** Vite 7.2.4
- **Styling:** Tailwind CSS 4.1.18
- **Router:** React Router DOM 7.13.0
- **Icons:** React Icons 5.5.0
- **Package Manager:** npm

## 📋 Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── About/          # About page components
│   │   ├── Blog/           # Blog page components
│   │   ├── FAQ/            # FAQ page components
│   │   ├── Home/           # Home page components
│   │   ├── Navbar.jsx      # Navigation component
│   │   └── Footer.jsx      # Footer component
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── FAQPage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── NotFound.jsx
│   │   └── LoginPage.jsx
│   ├── App.jsx             # Main app component with routing
│   ├── App.css
│   ├── index.css           # Global styles & Tailwind config
│   └── main.jsx            # Entry point
├── public/
│   ├── Images/             # Image assets
│   └── fonts/              # Custom fonts
├── package.json
├── vite.config.js
├── tailwind.config.js
└── eslint.config.js
```

## 🎨 Design System

### Color Palette
- **Primary:** `#54BD95` (Green)
- **Background:** `#F9F8FE` (Light Purple)
- **Text Active:** `#000000` (Black)
- **Text Muted:** `#A6A6A6` (Gray)
- **Dark Background:** `#161C28` (Dark Navy)

### Typography
- **Sans Font:** Mona Sans
- **Serif Font:** DM Serif Text
- **Custom Font:** Modern Negra (Demo)

### Utilities
- **Brand Gradient:** Linear gradient background (primary color blend)
- **Page Container:** Responsive padding and max-width wrapper
- **Responsive Design:** Mobile-first, fully responsive layouts

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

6. **Run ESLint**
   ```bash
   npm run lint
   ```

## 🚦 Routing

| Route | Component | Type | Description |
|-------|-----------|------|-------------|
| `/` | HomePage | Page | Home landing page |
| `/product` | ProductPage | Page | Product features and pricing |
| `/faq` | FAQPage | Page | Frequently asked questions |
| `/blog` | BlogPage | Page | Blog posts and resources |
| `/about` | AboutPage | Page | Company info and team |
| `/login` | LoginPage | Page | User login |
| `*` | NotFound | Page | 404 Not Found |

## 🎯 Key Components

### Navbar
- Responsive navigation with mobile menu toggle
- Logo and navigation links
- Login and Signup buttons
- Active link highlighting

### Footer
- Testimonials section
- Company information
- Links and social proof
- Dark background styling

### Modular Page Components
Each major page is divided into smaller, reusable components that can be:
- Individually tested
- Easily modified
- Reused across pages
- Maintained independently

## 📱 Responsive Design

All pages are fully responsive with:
- Mobile-first approach
- Tablet optimization
- Desktop layouts
- Flexible grid systems
- Touch-friendly buttons and interactive elements

## ✨ Features Highlights

- **Modern UI/UX:** Clean, professional design with smooth interactions
- **Component-Based:** Modular architecture for scalability
- **Fully Responsive:** Works seamlessly on all devices
- **Tailwind CSS:** Utility-first CSS for rapid development
- **React Router:** Client-side routing for smooth navigation
- **Performance:** Optimized with Vite for fast build and dev times
- **Accessibility:** Semantic HTML and proper heading hierarchy

## 🔧 Customization

### Adding a New Page
1. Create a new component in `src/pages/`
2. Create modular components in `src/components/[PageName]/`
3. Add route to `App.jsx`
4. Update Navbar links if needed

### Modifying Colors
Edit the `@theme` section in `src/index.css`:
```css
@theme {
    --color-primary: #54BD95;
    --color-text-active: #000000;
    --color-text-muted: #A6A6A6;
    /* ... other colors */
}
```

### Updating Typography
Modify font imports and definitions in `src/index.css`

## 📄 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.13.0",
  "react-icons": "^5.5.0",
  "tailwindcss": "^4.1.18",
  "@tailwindcss/vite": "^4.1.18"
}
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

