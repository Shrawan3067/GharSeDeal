# Suwidha Backend - Production-Grade OLX Marketplace

A scalable, enterprise-level backend for the Suwidha marketplace application built with Node.js, Express, MongoDB, Redis, and Socket.IO.

## 🏗️ Architecture Overview

This backend follows a microservice-friendly architecture designed for 1M+ concurrent users, featuring:

- **API Gateway**: Centralized request routing and authentication
- **Authentication Service**: JWT-based auth with refresh token rotation
- **User Service**: User management with comprehensive profiles
- **Listing Service**: Product/service listings with advanced search
- **Chat Service**: Real-time messaging with Socket.IO
- **Notification Service**: Email, SMS, and push notifications
- **Search Service**: Full-text search with geo-location support
- **Media Upload Service**: File uploads with CDN integration
- **Analytics Service**: Real-time metrics and monitoring

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 7.0+
- Redis 7.0+
- Docker & Docker Compose
- Kubernetes (for production)

### Development Setup

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd suwidha-backend
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Using Docker Compose**
   ```bash
   docker-compose up -d
   ```

### Production Deployment

1. **Build Docker Image**
   ```bash
   npm run docker:build
   ```

2. **Deploy to Kubernetes**
   ```bash
   kubectl apply -f k8s/
   ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── app.js                 # Main application entry point
│   ├── config/
│   │   ├── database.js       # MongoDB configuration
│   │   └── redis.js          # Redis configuration
│   ├── controllers/           # Request handlers
│   ├── middleware/           # Express middleware
│   │   ├── auth.js          # Authentication middleware
│   │   ├── errorHandler.js   # Error handling
│   │   └── rateLimiter.js   # Rate limiting
│   ├── models/               # MongoDB schemas
│   │   ├── User.js          # User model
│   │   ├── Listing.js       # Listing model
│   │   ├── Chat.js          # Chat model
│   │   └── Message.js       # Message model
│   ├── routes/               # API routes
│   │   ├── auth.js          # Authentication routes
│   │   ├── users.js         # User routes
│   │   ├── listings.js      # Listing routes
│   │   ├── chat.js          # Chat routes
│   │   └── search.js        # Search routes
│   ├── services/             # Business logic
│   │   ├── authService.js   # Authentication service
│   │   ├── listingService.js # Listing service
│   │   ├── chatService.js   # Chat service
│   │   └── notifications.js  # Notification service
│   ├── sockets/              # Socket.IO handlers
│   │   ├── chatSocket.js    # Chat socket handlers
│   │   └── notificationSocket.js # Notification handlers
│   └── utils/                # Utility functions
│       ├── asyncHandler.js   # Async error handling
│       ├── logger.js         # Logging utility
│       └── notifications.js  # Notification templates
├── k8s/                     # Kubernetes manifests
│   ├── api-deployment.yaml
│   ├── mongodb-deployment.yaml
│   ├── redis-deployment.yaml
│   ├── ingress.yaml
│   ├── secrets.yaml
│   └── hpa.yaml
├── docker-compose.yml          # Development setup
├── Dockerfile                # Production image
└── package.json              # Dependencies
```

## 🔐 Security Features

### Authentication & Authorization
- **JWT Access Tokens**: 15-minute expiration
- **Refresh Token Rotation**: 7-day expiration with automatic rotation
- **Device Management**: Track and manage user sessions
- **Multi-factor Auth**: Email and SMS OTP verification
- **Account Lockout**: Brute force protection
- **Session Management**: Redis-based session storage

### API Security
- **Rate Limiting**: Multiple tiers (general, auth, OTP, etc.)
- **Input Validation**: Comprehensive request validation
- **CORS Configuration**: Secure cross-origin requests
- **Helmet.js**: Security headers
- **XSS Protection**: Input sanitization
- **CSRF Protection**: Token-based CSRF prevention

### Data Protection
- **Password Hashing**: bcrypt with salt rounds
- **Token Blacklisting**: Redis-based token invalidation
- **Secure Cookies**: HTTP-only, secure, same-site
- **Data Encryption**: Sensitive data encryption at rest

## 📊 Performance Optimizations

### Database Optimization
- **MongoDB Indexes**: Optimized for 1M+ concurrent users
- **Compound Indexes**: Complex query optimization
- **Geo-spatial Indexes**: Location-based search
- **Text Search Indexes**: Full-text search capabilities
- **Connection Pooling**: Efficient database connections

### Caching Strategy
- **Redis Caching**: Multi-layer caching approach
- **Query Result Caching**: 30-minute TTL
- **Session Caching**: User session management
- **Rate Limit Caching**: Distributed rate limiting
- **Cache Invalidation**: Smart cache expiration

### Real-time Features
- **Socket.IO Scaling**: Horizontal socket scaling
- **Room-based Communication**: Efficient message routing
- **Pub/Sub Architecture**: Redis message broadcasting
- **Connection Management**: Graceful connection handling
- **Status Tracking**: Online/offline status management

## 🚀 Scalability Features

### Horizontal Scaling
- **Stateless Design**: Easy horizontal scaling
- **Load Balancing**: Nginx-based load distribution
- **Auto-scaling**: Kubernetes HPA configuration
- **Service Discovery**: Kubernetes service discovery
- **Health Checks**: Comprehensive health monitoring

### Performance Monitoring
- **Prometheus Metrics**: Real-time performance data
- **Grafana Dashboards**: Visual monitoring
- **Log Aggregation**: Centralized logging
- **Error Tracking**: Comprehensive error monitoring
- **APM Integration**: Application performance monitoring

## 📱 API Documentation

### Base URL
```
Production: https://api.suwidha.com/v1
Development: http://localhost:3000/v1
```

### Authentication Endpoints
```
POST /auth/register          # User registration
POST /auth/login             # User login
POST /auth/refresh-token     # Token refresh
POST /auth/send-email-otp    # Send email OTP
POST /auth/verify-email-otp  # Verify email OTP
POST /auth/forgot-password     # Forgot password
GET  /auth/profile            # Get user profile
PUT  /auth/profile            # Update user profile
```

### Listing Endpoints
```
GET    /listings              # Get listings with filters
POST   /listings              # Create new listing
GET    /listings/:id           # Get specific listing
PUT    /listings/:id           # Update listing
DELETE /listings/:id           # Delete listing
POST   /listings/:id/favorite # Add to favorites
DELETE /listings/:id/favorite # Remove from favorites
```

### Chat Endpoints
```
GET    /chat                   # Get user chats
POST   /chat                   # Create new chat
GET    /chat/:id               # Get chat messages
POST   /chat/:id/message       # Send message
PUT    /chat/:id/read          # Mark messages as read
```

### Search Endpoints
```
GET    /search                 # Search listings
GET    /search/location         # Location-based search
GET    /search/trending         # Trending listings
GET    /search/nearby          # Nearby listings
```

## 🔧 Configuration

### Environment Variables
```bash
# Application
NODE_ENV=production
PORT=3000

# Database
MONGODB_URI=mongodb://username:password@host:27017/suwidha

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=password

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@suwidha.com

# SMS
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=+1234567890

# Frontend
FRONTEND_URL=https://suwidha.com
```

## 🐳 Docker Deployment

### Build Image
```bash
docker build -t suwidha-backend .
```

### Run Container
```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e MONGODB_URI=mongodb://host:27017/suwidha \
  suwidha-backend
```

### Docker Compose
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down
```

## ☸️ Kubernetes Deployment

### Deploy All Resources
```bash
# Apply all manifests
kubectl apply -f k8s/deploy-all.yaml

# Check deployment status
kubectl get pods -n suwidha

# View logs
kubectl logs -f deployment/suwidha-api -n suwidha
```

### Scale Application
```bash
# Scale to 5 replicas
kubectl scale deployment suwidha-api --replicas=5 -n suwidha

# Enable auto-scaling
kubectl apply -f k8s/hpa.yaml -n suwidha
```

## 📈 Monitoring & Logging

### Application Logs
```bash
# View application logs
kubectl logs -f deployment/suwidha-api -n suwidha

# View MongoDB logs
kubectl logs -f deployment/suwidha-mongodb -n suwidha

# View Redis logs
kubectl logs -f deployment/suwidha-redis -n suwidha
```

### Health Checks
```bash
# Check API health
curl https://api.suwidha.com/health

# Check individual pod health
kubectl exec -it pod-name -- curl http://localhost:3000/health
```

### Performance Metrics
- **Prometheus**: `http://prometheus.suwidha.com`
- **Grafana**: `http://grafana.suwidha.com`
- **Custom Dashboards**: Real-time performance monitoring

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### API Testing
```bash
# Test authentication
curl -X POST http://localhost:3000/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test listing creation
curl -X POST http://localhost:3000/v1/listings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Listing","price":100,"category":"electronics"}'
```

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check MongoDB connection string
   - Verify network connectivity
   - Check MongoDB service status

2. **Redis Connection Errors**
   - Verify Redis configuration
   - Check Redis service status
   - Verify firewall settings

3. **Authentication Failures**
   - Check JWT secrets
   - Verify token expiration
   - Check refresh token rotation

4. **Performance Issues**
   - Monitor CPU and memory usage
   - Check database query performance
   - Review slow queries

### Debug Mode
```bash
# Enable debug logging
DEBUG=suwidha:* npm run dev

# Enable verbose logging
LOG_LEVEL=debug npm start
```

## 📚 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "current": 1,
    "limit": 20,
    "total": 100,
    "pages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## 🔄 Development Workflow

### Git Workflow
1. **Feature Branch**: Create feature branch from develop
2. **Development**: Implement and test locally
3. **Testing**: Run unit and integration tests
4. **Code Review**: Submit pull request
5. **Deployment**: Merge to main and deploy

### CI/CD Pipeline
- **GitHub Actions**: Automated testing and deployment
- **Docker Registry**: Automated image building
- **Kubernetes Deployment**: Automated deployment to production
- **Rollback Strategy**: Automated rollback on failure

## 📞 Support

### Documentation
- **API Docs**: `http://localhost:3000/api-docs` (development)
- **Swagger UI**: Interactive API documentation
- **Postman Collection**: Import for API testing

### Monitoring
- **Health Dashboard**: Real-time system health
- **Performance Metrics**: Application performance data
- **Error Tracking**: Comprehensive error monitoring

### Community
- **GitHub Issues**: Report bugs and feature requests
- **Documentation**: Contributing guidelines
- **Support**: Technical support channels

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request
6. Follow the code style guidelines

## 📞 Contact

- **Development Team**: dev@suwidha.com
- **Support**: support@suwidha.com
- **Documentation**: docs@suwidha.com

---

**Built with ❤️ for the Suwidha Marketplace Community**
