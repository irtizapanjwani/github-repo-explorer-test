# GitHub Repository Explorer

A modern, responsive web application built with Next.js 15, TypeScript, and Tailwind CSS that allows users to explore popular GitHub repositories and search for specific ones.

## Features

- 🔍 **Search Functionality**: Search for repositories by keyword with over 1,000 stars
- 📊 **Popular Repositories**: Browse the most popular repositories with over 5,000 stars
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Server-Side Rendering**: Initial page loads with SSR for better SEO and performance
- 🎯 **Pagination**: Navigate through results with Next/Previous buttons
- 🎨 **Clean UI**: Minimal and readable design using Tailwind CSS
- 🔄 **Loading States**: Clear loading indicators and error handling
- 📈 **Repository Details**: View repository name, owner, stars, description, and language

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: GitHub REST API v3
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## Project Structure

```
github-repo-explorer/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and Tailwind imports
│   │   ├── layout.tsx           # Root layout with metadata
│   │   ├── page.tsx             # Server component for SSR
│   │   └── HomeClient.tsx       # Client component with state management
│   ├── components/
│   │   ├── RepoCard.tsx         # Individual repository card component
│   │   ├── Pagination.tsx       # Pagination controls component
│   │   └── SearchBar.tsx        # Search input component
│   ├── types/
│   │   └── github.ts            # TypeScript interfaces for GitHub API
│   └── utils/
│       └── githubApi.ts         # API functions for fetching data
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd github-repo-explorer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

## API Usage

The application uses the GitHub REST API v3 with the following endpoints:

- **Popular Repositories**: `GET /search/repositories?q=stars:>5000&sort=stars&order=desc&per_page=30&page={page}`
- **Search Repositories**: `GET /search/repositories?q={keyword}+stars:>1000&sort=stars&order=desc&per_page=30&page={page}`

### Rate Limiting

GitHub API has rate limits:
- **Unauthenticated requests**: 60 requests per hour per IP
- **Authenticated requests**: 5,000 requests per hour

For production use, consider adding GitHub authentication to increase rate limits.

## Features in Detail

### Server-Side Rendering (SSR)
- Initial page load fetches popular repositories on the server
- Improves SEO and initial page load performance
- Fallback handling for API failures

### Search Functionality
- Real-time search with debouncing
- Filters repositories with 1,000+ stars
- Clear search functionality
- Search state management

### Responsive Design
- Mobile-first approach
- Responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)
- Touch-friendly interface
- Optimized for various screen sizes

### Error Handling
- Network error handling
- API rate limit handling
- User-friendly error messages
- Graceful fallbacks

## Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind classes in components for design changes
- Color scheme can be adjusted in the CSS variables

### API Configuration
- Update `src/utils/githubApi.ts` to modify API endpoints
- Add authentication headers for higher rate limits
- Adjust cache settings for different performance needs

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The application is a standard Next.js app and can be deployed to:
- Netlify
- Railway
- Heroku
- Any Node.js hosting provider

## Performance Optimizations

- Server-side rendering for initial load
- Image optimization with Next.js Image component
- Efficient re-rendering with React keys
- Tailwind CSS for minimal bundle size
- API response caching

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).