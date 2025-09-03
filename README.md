# Professional Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Perfect for computer science students and developers looking to showcase their work and attract internship/job opportunities.

## 🚀 Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Sections**: 
  - Hero section with profile introduction
  - About section with bio and highlights
  - Skills showcase with animated progress bars
  - Projects gallery with filtering
  - Education timeline with achievements
  - Contact form with validation
- **Performance Optimized**: Fast loading with optimized images and code
- **SEO Ready**: Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero/landing section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills showcase
│   ├── Projects.tsx    # Projects gallery
│   ├── Education.tsx   # Education timeline
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer section
├── data/               # Static data files
│   ├── projects.json   # Projects data
│   └── skills.json     # Skills data
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🎨 Customization

### Personal Information

1. **Update Hero Section** (`src/components/Hero.tsx`):
   - Replace "Your Name" with your actual name
   - Update the bio description
   - Add your profile image URL
   - Update social media links

2. **Update About Section** (`src/components/About.tsx`):
   - Write your personal bio
   - Update university/school information
   - Add your achievements and highlights

3. **Update Projects** (`src/data/projects.json`):
   - Add your actual projects
   - Include project descriptions, technologies, and links
   - Replace placeholder images with your project screenshots

4. **Update Skills** (`src/data/skills.json`):
   - Add your programming languages and proficiency levels
   - Update frameworks, tools, and databases you're familiar with

5. **Update Education** (`src/components/Education.tsx`):
   - Add your educational background
   - Include certifications and achievements
   - Update GPAs and dates

6. **Update Contact Information** (`src/components/Contact.tsx`):
   - Add your actual email, phone, and location
   - Update social media profiles

### Styling

The website uses Tailwind CSS for styling. You can customize:

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Fonts**: Add custom fonts in `src/index.css`
- **Animations**: Modify or add animations in `src/index.css`

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.tsx`
3. Update the navigation in `src/components/Header.tsx`

## 📱 Contact Form Integration

The contact form is ready to be integrated with email services:

### Option 1: EmailJS
```bash
npm install @emailjs/browser
```

### Option 2: Netlify Forms
Add `netlify` attribute to the form tag and deploy to Netlify.

### Option 3: Firebase
```bash
npm install firebase
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify

1. Push your code to GitHub
2. Connect your repository to [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Manual Build

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📄 Resume Integration

1. Add your resume PDF to the `public/` directory
2. Update the download link in the Hero section
3. Ensure the file is named `resume.pdf` or update the path accordingly

## 🎯 SEO Optimization

- Update `index.html` title and meta tags
- Add proper alt texts to images
- Use semantic HTML structure
- Add structured data for better search visibility

## 📊 Analytics

To add Google Analytics:

1. Create a Google Analytics account
2. Add the tracking ID to your environment variables
3. Install and configure analytics library

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Images from [Pexels](https://pexels.com/)
- Inspired by modern portfolio designs

---

Built with ❤️ by [Your Name]