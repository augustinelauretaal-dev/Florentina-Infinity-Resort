# Florentina Infinity Resort Website

A modern, responsive, and professional website for Florentina Infinity Resort, located in Baloc, Santo Domingo, Nueva Ecija.

## Features

- **Modern Resort-Style UI**: Clean and professional layout with tropical resort colors
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Micro-interactions and scroll animations
- **SEO Optimized**: Complete meta tags and search engine optimization
- **Interactive Components**: 
  - Sticky navigation bar
  - Image gallery with lightbox
  - Contact form with validation
  - Floating action buttons
  - Google Maps integration

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Animations**: Framer Motion (ready to implement)
- **TypeScript**: Full type safety

## Pages & Sections

1. **Hero Section**: Resort branding with CTAs
2. **About Section**: Resort description and features
3. **Amenities Section**: Icon cards showcasing facilities
4. **Pricing Section**: Flexible pricing cards
5. **Gallery Section**: Image grid with lightbox preview
6. **Reviews Section**: Testimonial cards with star ratings
7. **Location Section**: Google Maps embed and contact info
8. **Contact Section**: Contact form and quick actions
9. **Footer**: Social media links and copyright

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
  app/                    # Next.js app router
    globals.css          # Global styles
    layout.tsx           # Root layout with metadata
    page.tsx             # Main page
  components/
    layout/              # Layout components
      Navbar.tsx
      Footer.tsx
    sections/            # Page sections
      Hero.tsx
      About.tsx
      Amenities.tsx
      Pricing.tsx
      Gallery.tsx
      Reviews.tsx
      Location.tsx
      Contact.tsx
    ui/                  # UI components
      FloatingButtons.tsx
public/                  # Static assets
  images/               # Resort images
  gallery/              # Gallery images
```

## Customization

### Colors
The website uses a tropical resort color scheme:
- Ocean Blue (#3b82f6)
- Sky Blue (#06b6d4) 
- White (#ffffff)
- Soft Green Accents

### Images
Replace the placeholder images in the `public/` directory with actual resort photos:
- `resort-hero.jpg` - Hero section background
- `resort-about.jpg` - About section image
- `gallery/` folder - Gallery images

### Contact Information
Update contact details in the following components:
- `Navbar.tsx` - Phone number and social links
- `Footer.tsx` - Contact information
- `Contact.tsx` - Form handling and contact details
- `Location.tsx` - Address and map coordinates

## Deployment

### Deploy on Vercel
The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

### Other Hosting Options
- Netlify
- AWS Amplify
- DigitalOcean
- Traditional VPS with Docker

## Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Contact form handling (if using external service)
CONTACT_FORM_ENDPOINT=your_endpoint_url

# Google Analytics (optional)
GA_MEASUREMENT_ID=your_ga_id

# Facebook Pixel (optional)
FACEBOOK_PIXEL_ID=your_pixel_id
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is proprietary to Florentina Infinity Resort.

## Contact

**Florentina Infinity Resort**
- Location: Baloc, Santo Domingo, Nueva Ecija
- Phone: 0967 517 3928
- Facebook: @florentinainfinityresort
