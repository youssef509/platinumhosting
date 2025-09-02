# Platinum 🌐

**Your one-stop solution for all```
platinumhosting/
├── 📱 src/
│   ├── app/                    # Next.js App Router
│   │   ├── (root)/
│   │   │   ├── domain/         # Domain search page
│   │   │   └── layout.tsx      # Root layout
│   ├── api/ needs** - A modern domain registration and hosting management platform built with Next.js and integrated with ICDSoft Reseller API.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Zod](https://img.shields.io/badge/Zod-3.0-blue?style=flat-square)](https://zod.dev/)

## 🚀 Features

### 🔍 **Advanced Domain Search**
- **Real-time Domain Availability Check** using ICDSoft Reseller API
- **Smart Search Detection** - automatically detects single domain vs bulk search
- **Multiple TLD Support** - .com, .net, .org, .io, .co, .app, .info, .biz
- **Interactive Extension Selection** - click-to-search popular extensions
- **Domain Validation** - comprehensive input validation with Zod schemas

### 🎨 **Modern UI/UX**
- **Responsive Design** - mobile-first approach with Tailwind CSS
- **Dark/Light Mode** - theme switching with next-themes
- **Component Library** - built with shadcn/ui components
- **Accessibility** - ARIA compliant with keyboard navigation
- **Loading States** - smooth user experience with proper feedback

### 🏗️ **Technical Architecture**
- **Clean Architecture** - modular components with single responsibility
- **Custom Hooks** - reusable logic with `useDomainSearch`
- **Type Safety** - full TypeScript implementation with runtime validation
- **API Integration** - RESTful API design with proper error handling
- **Schema Validation** - Zod schemas for runtime type checking

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Next.js 15.5.2 | Full-stack React framework with App Router |
| **Language** | TypeScript | Type-safe development |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **UI Components** | shadcn/ui | Modern, accessible component library |
| **Validation** | Zod | Runtime schema validation |
| **Theme** | next-themes | Dark/light mode support |
| **API Integration** | ICDSoft Reseller API | Domain and hosting management |
| **Icons** | Lucide React | Beautiful, customizable icons |

## 📁 Project Structure

```
tawartech/
├── 📱 src/
│   ├── app/                    # Next.js App Router
│   │   ├── (root)/
│   │   │   ├── domain/         # Domain search page
│   │   │   └── layout.tsx      # Root layout
│   │   ├── api/
│   │   │   └── domains/
│   │   │       └── search/     # Domain search API endpoint
│   │   └── layout.tsx          # Global layout
│   └── lib/
│       └── utils.ts            # Utility functions
├── 🎨 components/
│   ├── domains/                # Domain-specific components
│   │   ├── domain-search-form.tsx
│   │   ├── domain-results.tsx
│   │   ├── popular-extensions.tsx
│   │   ├── error-display.tsx
│   │   └── index.ts
│   ├── shared/                 # Shared components
│   │   ├── header/
│   │   └── footer.tsx
│   └── ui/                     # shadcn/ui components
├── 🪝 hook/
│   ├── use-domain-search.ts    # Domain search hook
│   └── mode-toggle.tsx         # Theme toggle hook
├── 📚 libs/
│   ├── constants/              # App constants
│   └── schemas/
│       └── domain.ts           # Domain validation schemas
├── 🔧 services/
│   └── domains/
│       └── search.ts           # Domain search service
└── 🎯 public/
    └── images/                 # Static assets
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- ICDSoft Reseller Account (for API access)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/youssef509/platinumhosting.git
   cd platinumhosting
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Configure your `.env` file:
   ```env
   # Application Configuration
   APP_NAME=Platinum Hosting
   APP_DESCRIPTION=Your one-stop solution for all hosting needs
   APP_URL=http://localhost:3000

   # ICDSoft API Configuration
   RESELLER_APP_URL=https://api.suresupport.com
   RESELLER_API_TOKEN=your_api_token_here
   RESELLER_HMAC_SECRET=your_hmac_secret_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔗 API Integration

### ICDSoft Reseller API

Platinum integrates with the ICDSoft Reseller API to provide:

- **Domain Availability Checking**
- **Domain Registration Management**
- **Hosting Account Administration**
- **SSL Certificate Management**
- **Payment Processing**

#### API Endpoints Used

| Endpoint | Purpose | Implementation |
|----------|---------|----------------|
| `/domain-check` | Check domain availability | ✅ Implemented |
| `/domain-list` | List registered domains | 🚧 Planned |
| `/domain-details` | Get domain information | 🚧 Planned |
| `/account-list` | List hosting accounts | 🚧 Planned |

## 🧩 Component Architecture

### Domain Search Components

#### `DomainSearchForm`
- Real-time input validation
- Smart search type detection
- Keyboard shortcuts support

#### `DomainResults`
- Status indicators (Available/Taken/Error)
- Additional domain information (ICANN, Transferable)
- Add to cart functionality

#### `PopularExtensions`
- Interactive extension badges
- Quick domain search with extensions
- Accessibility features

#### `ErrorDisplay`
- User-friendly error messages
- Dismissible error states
- Proper error categorization

### Custom Hooks

#### `useDomainSearch`
```typescript
const {
  results,        // Domain search results
  isSearching,    // Loading state
  error,          // Error message
  searchDomains,  // Search function
  clearResults,   // Clear results
  clearError      // Clear error
} = useDomainSearch();
```

## 📋 Validation Schemas

### Domain Validation with Zod

```typescript
// Domain name validation
const domainNameSchema = z
  .string()
  .min(1, 'Domain name is required')
  .max(253, 'Domain name is too long')
  .regex(/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/)
  .refine(/* additional validation rules */);

// API request/response validation
const domainSearchRequestSchema = z.object({
  domain: z.string().min(1),
  searchType: z.enum(['single', 'bulk']),
  extensions: z.array(z.string()).optional(),
});
```

## 🎨 Design System

### Theme Configuration

- **Light/Dark Mode** - Automatic system detection with manual override
- **Color Palette** - Consistent design tokens
- **Typography** - Inter font family with proper scaling
- **Responsive Breakpoints** - Mobile-first design approach

### Component Variants

```typescript
// Button variants
<Button variant="default" size="lg">Primary Action</Button>
<Button variant="outline" size="sm">Secondary</Button>
<Button variant="ghost">Tertiary</Button>

// Badge variants  
<Badge variant="default">Available</Badge>
<Badge variant="secondary">Taken</Badge>
<Badge variant="destructive">Error</Badge>
```

## 🔒 Security Features

- **Input Sanitization** - All user inputs validated and sanitized
- **API Key Protection** - Environment variables for sensitive data
- **XSS Prevention** - React's built-in protection + validation
- **CSRF Protection** - Next.js built-in CSRF protection

## 🚀 Performance Optimizations

- **Code Splitting** - Automatic route-based splitting
- **Image Optimization** - Next.js Image component
- **Font Optimization** - Self-hosted Inter font
- **Bundle Analysis** - Tree shaking and dead code elimination
- **Caching Strategy** - API response caching

## 🧪 Testing Strategy

```bash
# Unit Tests (Planned)
npm run test

# E2E Tests (Planned)  
npm run test:e2e

# Type Checking
npm run type-check

# Linting
npm run lint
```

## 📈 Roadmap

### Phase 1: Domain Management ✅
- [x] Domain search functionality
- [x] Real-time availability checking
- [x] Component architecture
- [x] Zod validation integration

### Phase 2: Shopping Cart 🚧
- [ ] Add to cart functionality
- [ ] Cart state management
- [ ] Checkout process
- [ ] Price calculation

### Phase 3: User Authentication 📋
- [ ] User registration/login
- [ ] Dashboard implementation
- [ ] Order history
- [ ] Domain management

### Phase 4: Advanced Features 📋
- [ ] Domain transfer functionality
- [ ] SSL certificate management
- [ ] Hosting account creation
- [ ] Payment integration

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Youssef Ahmed** - *Initial work* - [youssef509](https://github.com/youssef509)

## 🙏 Acknowledgments

- [ICDSoft](https://www.icdsoft.com/) for their comprehensive reseller API
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Vercel](https://vercel.com/) for Next.js and deployment platform
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📞 Support

- **Documentation**: Check the `/docs` folder (coming soon)
- **Issues**: [GitHub Issues](https://github.com/youssef509/platinumhosting/issues)
- **Email**: youssef201.dev@gmail.com

---

<div align="center">
  <p>Built with ❤️ by Youssef Ahmed</p>
  <p>
    <a href="https://platinumhosting.com">Website</a> •
    <a href="https://github.com/youssef509/platinumhosting/issues">Report Bug</a> •
    <a href="https://github.com/youssef509/platinumhosting/issues">Request Feature</a>
  </p>
</div>
