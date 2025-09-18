Portfolio for Saravjit Singh — Next.js 15 + Tailwind (app router)

Getting Started
1) Install deps
   - Windows PowerShell:
     - cd portfolio
     - npm install
2) Run dev server
   - npm run dev
   - Open http://localhost:3000

Customize Content
- Edit src/app/page.tsx:
  - Name, tagline, location (hero section)
  - About/Experience/Projects/Skills/Contact data
  - Header/footer links (email, LinkedIn, GitHub)
- Resume
  - Replace public/Resume.txt or add public/Resume.pdf and update links
- Brand
  - Tweak CSS vars in src/app/globals.css: --brand, --brand-contrast
  - Drop a headshot image into public/ and replace the placeholder

Theming
- Dark/light via class "dark"; toggled by the header button

SEO & PWA
- Metadata configured in src/app/layout.tsx (Open Graph/Twitter)
- Place public/og.png (1200x630) for rich previews
- Web manifest: public/site.webmanifest

Deploy
- Vercel recommended:
  - Push the folder to a Git repo
  - Import to Vercel, set framework = Next.js
  - Build command: next build (default)
  - Output: .next (default)

Notes
- Requires Node 18+
- Uses Next.js 15 app directory and Turbopack in dev
