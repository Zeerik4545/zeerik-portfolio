# Zeerik Raza — Portfolio

Personal portfolio site for **Zeerik Raza**, Senior Salesforce Developer.
Live at **[zeerikraza.com](https://zeerikraza.com)**.

## Tech stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Framer Motion** for animations
- **next-themes** for light/dark mode

## Development

```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:8080)
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Structure

```
src/
  components/portfolio/   # Hero, About, Experience, Skills, Projects, Certificates, Contact, Footer, Navbar
  components/ui/          # shadcn/ui primitives
  pages/                  # Index (single-page site) + NotFound (404)
  hooks/                  # scroll animation / progress hooks
  index.css               # design system + light/dark theme variables
public/
  zeerik.jpg              # profile photo
  og-image.png            # social share banner (1200×630)
  projects/               # project/client logos
  Zeerik-Raza-Resume.pdf  # downloadable CV
```

## Deployment

Static build (`npm run build`) deployed via **Cloudflare Pages**, with the custom domain
`zeerikraza.com` managed through Cloudflare DNS.
