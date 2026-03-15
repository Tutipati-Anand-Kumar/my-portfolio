# 🌌 Premium Cosmic Portfolio

A high-end, responsive developer portfolio built with **Next.js 16**, **TypeScript**, and **Framer Motion**. Featuring a premium "Cosmic" theme with deep space aesthetics, fluid animations, and real-time form validations.

## 🚀 Teck Stack

- **Frontend:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/)
- **3D Elements:** [React Three Fiber](https://r3f.docs.pmnd.rs/) (Stars & Cosmic effects)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Form Handling:** [EmailJS](https://www.emailjs.com/) & Native Fetch API

## ✨ Key Features

- **Premium UI:** Glassmorphism, smooth gradients, and interactive star fields.
- **Dynamic Projects:** Horizontal Cube-scrolling project cards with live links.
- **Validation:** Real-time `onChange` validation for contact forms with character counters.
- **Responsive:** Mobile-first design with a unique "Capsule" navigation.
- **Performance:** Optimized images using `next/image` and smooth transitions.

## 📁 Project Structure

```bash
├── src/
│   ├── app/              # Next.js App Router (Pages & Layouts)
│   ├── components/       # Reusable UI Components
│   ├── lib/              # Utility functions and shared logic
│   └── types/            # TypeScript definitions
├── public/               # Static assets (Images, favicon)
├── tailwind.config.ts    # Design tokens and theme configuration
└── vercel.json           # Deployment & Routing configuration
```

## 🛠️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Tutipati-Anand-Kumar/my-portfolio.git
cd my-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### 4. Setup Environment Variables
Create a `.env.local` file in the root directory and add the following:

```env
# Email Configuration (Nodemaller)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
```

> [!IMPORTANT]
> Never commit your real `.env` file to GitHub. Use the variables above as a template.

## 🚢 Deployment to Vercel

1. **Push to GitHub:** Create a new repository and push your code.
2. **Connect Vercel:** Go to [Vercel](https://vercel.com/), click "Add New," and select your repository.
3. **Environment Variables:** If you are using EmailJS or custom APIs, add your keys in the Vercel Dashboard.
4. **Deploy:** Vercel will automatically build and deploy every time you push to the main branch.

---
Developed with ❤️ by **Anand Kumar**
