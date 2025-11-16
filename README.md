# Nexus - SaaS Startup Landing Page

A modern, responsive landing page for a SaaS startup built with Next.js 14, React, and Tailwind CSS.

![Nexus Landing Page](./public/preview.png)

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Setup Instructions](#setup-instructions)
- [Project Structure](#project-structure)
- [Editing Guidelines](#editing-guidelines)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Features

- ✅ Fully responsive design
- ✅ Modern UI with animations and transitions
- ✅ Server-side rendering with Next.js
- ✅ Optimized performance
- ✅ SEO-friendly
- ✅ Mobile-first approach
- ✅ Accessible components
- ✅ Hydration error prevention

## Technologies Used

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

## Setup Instructions

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/nexus-saas-landing.git
cd nexus-saas-landing/frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # App Router pages
│   │   ├── globals.css      # Global styles
│   │   ├── layout.js        # Root layout
│   │   └── page.js          # Home page
│   ├── components/          # React components
│   │   ├── ClientOnly.jsx   # Client-only rendering helper
│   │   ├── Contact.jsx      # Contact section
│   │   ├── Features.jsx     # Features section
│   │   ├── Footer.jsx       # Footer component
│   │   ├── Hero.jsx         # Hero section
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Pricing.jsx      # Pricing section
│   │   └── Testimonials.jsx # Testimonials section
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json            # Project dependencies
```

## Editing Guidelines

### Updating Social Media Links

Social media links can be found in two components:

1. **Footer.jsx** - Located at `src/components/Footer.jsx`
   ```javascript
   const socialLinks = [
     {
       name: "Twitter",
       url: "#", // ← Replace with your Twitter URL
       icon: (/* ... */)
     },
     {
       name: "LinkedIn",
       url: "#", // ← Replace with your LinkedIn URL
       icon: (/* ... */)
     },
     {
       name: "GitHub",
       url: "#", // ← Replace with your GitHub URL
       icon: (/* ... */)
     }
   ];
   ```

2. **Contact.jsx** - Located at `src/components/Contact.jsx`
   ```javascript
   <div className="flex space-x-4">
     <a 
       href="#" // ← Replace with your Twitter URL
       className="bg-gray-800 hover:bg-primary-blue transition-colors duration-300 w-12 h-12 rounded-full flex items-center justify-center"
       aria-label="Twitter"
     >
       {/* ... */}
     </a>
     <a 
       href="#" // ← Replace with your LinkedIn URL
       className="bg-gray-800 hover:bg-primary-blue transition-colors duration-300 w-12 h-12 rounded-full flex items-center justify-center"
       aria-label="LinkedIn"
     >
       {/* ... */}
     </a>
     <a 
       href="#" // ← Replace with your GitHub URL
       className="bg-gray-800 hover:bg-primary-blue transition-colors duration-300 w-12 h-12 rounded-full flex items-center justify-center"
       aria-label="GitHub"
     >
       {/* ... */}
     </a>
     <a 
       href="#" // ← Replace with your Facebook URL
       className="bg-gray-800 hover:bg-primary-blue transition-colors duration-300 w-12 h-12 rounded-full flex items-center justify-center"
       aria-label="Facebook"
     >
       {/* ... */}
     </a>
   </div>
   ```

### Changing Contact Information

Update contact details in `src/components/Contact.jsx`:

```javascript
<div className="space-y-6">
  <div className="flex items-start">
    <div className="text-primary-blue mr-4 mt-1">
      {/* ... */}
    </div>
    <div>
      <h4 className="text-lg font-semibold mb-1">Phone</h4>
      <p className="text-gray-400">+1 (555) 123-4567</p> {/* ← Update phone number */}
    </div>
  </div>
  
  <div className="flex items-start">
    <div className="text-primary-blue mr-4 mt-1">
      {/* ... */}
    </div>
    <div>
      <h4 className="text-lg font-semibold mb-1">Email</h4>
      <p className="text-gray-400">hello@nexus.com</p> {/* ← Update email */}
    </div>
  </div>
  
  <div className="flex items-start">
    <div className="text-primary-blue mr-4 mt-1">
      {/* ... */}
    </div>
    <div>
      <h4 className="text-lg font-semibold mb-1">Office</h4>
      <p className="text-gray-400">123 Business Avenue,<br />San Francisco, CA 94107</p> {/* ← Update address */}
    </div>
  </div>
</div>
```

### Modifying Pricing Plans

Update pricing information in `src/components/Pricing.jsx`:

```javascript
const plans = [
  {
    name: "Starter",
    price: isAnnual ? "$19" : "$24", // ← Update prices
    period: isAnnual ? "/month (billed yearly)" : "/month (billed monthly)",
    description: "Perfect for individuals and small teams",
    features: [
      "Up to 5 users", // ← Update features
      "Basic analytics",
      "100+ integrations",
      "Email support",
      "1GB storage"
    ],
    cta: "Get Started",
    popular: false
  },
  // ... Professional and Enterprise plans
];
```

### Customizing Features

Update features in `src/components/Features.jsx`:

```javascript
const features = [
  {
    title: "Real-time Analytics", // ← Update title
    description: "Monitor your business metrics in real-time with customizable dashboards.", // ← Update description
    icon: (/* ... */) // ← Update icon if needed
  },
  // ... Additional features
];
```

### Updating Testimonials

Modify testimonials in `src/components/Testimonials.jsx`:

```javascript
const testimonials = [
  {
    name: "Alex Johnson", // ← Update name
    role: "CEO, TechStart Inc.", // ← Update role
    content: "This platform has completely transformed how we operate. The insights we've gained have led to a 40% increase in productivity." // ← Update testimonial
  },
  // ... Additional testimonials
];
```

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to GitHub
2. Sign in to [Vercel](https://vercel.com/)
3. Create a new project and import your repository
4. Vercel will automatically detect the Next.js framework
5. Deploy!

### Deploy to Other Platforms

Build the application:

```bash
npm run build
```

This will create an optimized production build in the `.next` directory. You can then deploy this build to any hosting platform that supports Node.js applications.

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help with customization, feel free to reach out through the contact information provided on the website or open an issue on GitHub.