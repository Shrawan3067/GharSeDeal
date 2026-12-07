# GharSeDeal

A modern, full-stack classifieds marketplace platform built for buying and selling goods, services, and real estate across India. Inspired by platforms like OLX, GharSeDeal provides a seamless experience for users to list, discover, and transact with confidence.

## 🚀 Features

### For Buyers
- **Advanced Search**: Filter by category, location, price range, and more
- **Real-time Chat**: Instant messaging with sellers via Socket.IO
- **Saved Listings**: Bookmark favorite items for later
- **Location-based Discovery**: Find listings near you
- **Verified Sellers**: Trust badges for authenticated sellers
- **Detailed Listings**: Rich media support with image galleries

### For Sellers
- **Easy Listing Creation**: Simple form to create listings
- **Boost Listings**: Promote listings for better visibility
- **Analytics Dashboard**: Track views, contacts, and performance
- **Chat Management**: Communicate with potential buyers
- **Multi-city Support**: List in multiple cities
- **Profile Management**: Build seller reputation

### Platform Features
- **Real-time Notifications**: Stay updated on messages and offers
- **Secure Authentication**: JWT-based auth with refresh tokens
- **Responsive Design**: Works seamlessly on mobile and desktop
- **SEO Optimized**: Fast loading with proper meta tags
- **Category System**: 20+ categories with subcategories
- **Multi-city Support**: Available in 10+ major Indian cities

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14.2.3 (React 18)
- **Styling**: Tailwind CSS 3.3.0
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Image Optimization**: Sharp
- **State Management**: React Context API

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB 7.0+
- **Cache**: Redis 7.0+
- **Real-time**: Socket.IO
- **Authentication**: JWT with refresh tokens
- **File Upload**: Multer with CDN integration
- **Security**: Helmet.js, bcrypt, rate limiting

### DevOps
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Kubernetes
- **Monitoring**: Prometheus & Grafana
- **CI/CD**: GitHub Actions

## 📁 Project Structure

```
GharSeDeal/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages
│   │   ├── [slug]/[city]/  # Category pages
│   │   ├── listing/[id]/   # Listing detail pages
│   │   ├── seller/[id]/    # Seller profile pages
│   │   ├── dashboard/      # User dashboard
│   │   ├── search/         # Search page
│   │   ├── saved/          # Saved listings
│   │   ├── advertise/      # Create listing
│   │   └── boost/          # Boost listings
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ListingCard.jsx
│   │   ├── CategoryCard.jsx
│   │   └── ...
│   ├── context/            # React context providers
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   │   ├── categories.js   # Category definitions
│   │   ├── mockListings.js # Mock data
│   │   ├── api.js          # API client
│   │   └── urlHelpers.js   # URL utilities
│   ├── public/             # Static assets
│   └── styles/             # Global styles
├── backend/                # Express.js backend API
│   ├── src/
│   │   ├── app.js         # Main application entry
│   │   ├── config/        # Database & Redis config
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── sockets/       # Socket.IO handlers
│   │   └── utils/         # Utility functions
│   ├── k8s/               # Kubernetes manifests
│   ├── docker-compose.yml # Development setup
│   └── Dockerfile         # Production image
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB 7.0+
- Redis 7.0+
- Docker & Docker Compose (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/GharSeDeal.git
   cd GharSeDeal
   ```

2. **Install dependencies**

   Frontend:
   ```bash
   cd frontend
   npm install
   ```

   Backend:
   ```bash
   cd ../backend
   npm install
   ```

3. **Environment Configuration**

   Create `.env` files in both frontend and backend directories:

   **Frontend `.env`**:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3001
   ```

   **Backend `.env`**:
   ```env
   NODE_ENV=development
   PORT=3000
   
   # Database
   MONGODB_URI=mongodb://localhost:27017/gharsedeal
   
   # Redis
   REDIS_HOST=localhost
   REDIS_PORT=6379
   
   # JWT
   JWT_SECRET=your-super-secret-jwt-key
   JWT_REFRESH_SECRET=your-super-secret-refresh-key
   
   # Email (optional)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   
   # Frontend URL
   FRONTEND_URL=http://localhost:3001
   ```

### Running the Application

#### Development Mode

**Start Backend**:
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:3000`

**Start Frontend**:
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3001`

#### Using Docker Compose

```bash
# Start all services (MongoDB, Redis, Backend)
docker-compose up -d

# Start frontend separately
cd frontend
npm run dev
```

#### Production Build

**Frontend**:
```bash
cd frontend
npm run build
npm start
```

**Backend**:
```bash
cd backend
npm run docker:build
docker run -p 3000:3000 gharsedeal-backend
```

## 📚 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Backend
- `npm run dev` - Start development server
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run docker:build` - Build Docker image

## 🔧 Configuration

### Categories

The platform supports 20+ categories with subcategories. Categories are defined in `frontend/lib/categories.js`:

- Apparels & Accessories
- Automobiles
- Beauty & Health
- Books & Learning
- Business & Industrial
- Computers & Peripherals
- Electronics, TVs, & More
- Events & Happenings
- Fresh Veggies & Meat
- Furnishings & Appliances
- Jobs
- Mobile Phones & Accessories
- Music Instruments
- Pets & Pet Care
- Pets for Adoption & Free Stuff
- Real Estate
- Services
- Sports & Fitness
- Toys & Video Games
- Travel, Tours & Packages
- Want To Buy (Buyer's List)

### Cities

Available cities (defined in `frontend/lib/categories.js`):
- Kathmandu
- Pokhara
- Lalitpur
- Bhaktapur
- Biratnagar
- Birgunj
- Dharan
- Butwal
- Hetauda
- Bharatpur

## 🔐 Security Features

- **JWT Authentication**: Access tokens (15 min) + Refresh tokens (7 days)
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Multiple tiers for different endpoints
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Secure cross-origin configuration
- **XSS Protection**: Input sanitization
- **CSRF Protection**: Token-based prevention

## 📊 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh-token` - Refresh access token
- `GET /api/v1/auth/profile` - Get user profile

### Listings
- `GET /api/v1/listings` - Get listings with filters
- `POST /api/v1/listings` - Create new listing
- `GET /api/v1/listings/:id` - Get specific listing
- `PUT /api/v1/listings/:id` - Update listing
- `DELETE /api/v1/listings/:id` - Delete listing

### Chat
- `GET /api/v1/chat` - Get user chats
- `POST /api/v1/chat` - Create new chat
- `POST /api/v1/chat/:id/message` - Send message

### Search
- `GET /api/v1/search` - Search listings
- `GET /api/v1/search/location` - Location-based search

## 🧪 Testing

### Frontend
```bash
cd frontend
npm test
```

### Backend
```bash
cd backend
npm test
npm run test:coverage
```

## 📈 Performance Optimizations

- **MongoDB Indexing**: Optimized for 1M+ concurrent users
- **Redis Caching**: Multi-layer caching strategy
- **Image Optimization**: Next.js Image component with Sharp
- **Code Splitting**: Automatic code splitting in Next.js
- **Lazy Loading**: Component and route-based lazy loading
- **CDN Integration**: Static assets served via CDN

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Backend Deployment (Kubernetes)

```bash
# Apply Kubernetes manifests
kubectl apply -f backend/k8s/

# Check deployment status
kubectl get pods -n gharsedeal

# View logs
kubectl logs -f deployment/gharsedeal-api -n gharsedeal
```

### Docker Deployment

```bash
# Build backend image
cd backend
docker build -t gharsedeal-backend .

# Run container
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e MONGODB_URI=mongodb://host:27017/gharsedeal \
  gharsedeal-backend
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@gharsedeal.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Inspired by OLX and other classifieds platforms
- Built with modern web technologies
- Icons by Lucide React
- UI components inspired by modern design systems

## 📄 License

**Proprietary — All Rights Reserved.** This software and its source code may not be copied, modified, distributed, or used without prior written permission. See [LICENSE](./LICENSE) for details.

---

**Built with ❤️ for the GharSeDeal Community**
