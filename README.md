# 🚀 MERN Job Portal

A comprehensive full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, job posting functionality, and advanced analytics dashboard.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![Node.js](https://img.shields.io/badge/Node.js-20.17.0-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [API Documentation](#-api-documentation)
- [Usage Guide](#-usage-guide)
- [Authentication Flow](#-authentication-flow)
- [Screenshots](#-screenshots)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based authentication** with secure token management
- **User registration and login** with form validation
- **Protected routes** that require authentication
- **Password hashing** using bcryptjs
- **Automatic token refresh** and logout functionality

### 💼 Job Management
- **Job Posting Form** with comprehensive validation
- **CRUD operations** for job management (Create, Read, Update, Delete)
- **Real-time job status updates** (Active/Expired/Closed)
- **Job search and filtering** capabilities
- **Bulk job operations**

### 📊 Analytics Dashboard
- **Interactive charts** using Recharts library
- **Job statistics** and key performance metrics
- **Company performance analysis**
- **Monthly posting trends** visualization
- **Real-time data updates**

### 🎨 User Interface
- **Responsive design** that works on all devices
- **Modern UI** built with Tailwind CSS
- **Sidebar navigation** with active state indicators
- **Toast notifications** for user feedback
- **Loading states** and error handling
- **Mobile-first approach**

### 🚀 Additional Features
- **Profile management** with user statistics
- **Data persistence** with MongoDB Atlas
- **RESTful API** with comprehensive endpoints
- **Error handling** and validation
- **CORS configuration** for cross-origin requests

## 🛠 Tech Stack

### Backend Technologies
- **Node.js** (v20.17.0) - JavaScript runtime
- **Express.js** (v4.18.2) - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** (v7.5.0) - MongoDB object modeling
- **JWT** (v9.0.2) - JSON Web Token authentication
- **bcryptjs** (v2.4.3) - Password hashing
- **express-validator** (v7.0.1) - Input validation
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v16.3.1) - Environment variable management

### Frontend Technologies
- **React.js** (v18.2.0) - Frontend library
- **React Router DOM** (v6.8.1) - Client-side routing
- **Axios** (v1.3.4) - HTTP client
- **Recharts** (v2.5.0) - Data visualization
- **Tailwind CSS** (v3.2.7) - Utility-first CSS framework
- **React Hot Toast** (v2.4.0) - Toast notifications
- **Lucide React** (v0.263.1) - Icon library

### Development Tools
- **Nodemon** - Development server
- **Concurrently** - Run multiple commands
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📁 Project Structure

```
mern-job-portal/
├── client/                          # React Frontend
│   ├── public/
│   │   ├── index.html              # Main HTML template
│   │   └── manifest.json           # PWA manifest
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/               # Authentication components
│   │   │   │   ├── Login.js        # Login component
│   │   │   │   ├── Register.js     # Registration component
│   │   │   │   └── ProtectedRoute.js # Route protection
│   │   │   └── dashboard/          # Dashboard components
│   │   │       ├── Dashboard.js    # Main dashboard
│   │   │       ├── Sidebar.js      # Navigation sidebar
│   │   │       ├── JobPostingForm.js # Job creation form
│   │   │       ├── JobPosted.js    # Job listing & management
│   │   │       ├── Profile.js      # User profile
│   │   │       └── CustomerAnalysis.js # Analytics dashboard
│   │   ├── contexts/
│   │   │   └── AuthContext.js      # Authentication context
│   │   ├── App.js                  # Main App component
│   │   ├── index.js                # React entry point
│   │   └── index.css               # Global styles
│   ├── package.json                # Frontend dependencies
│   ├── tailwind.config.js          # Tailwind configuration
│   └── postcss.config.js           # PostCSS configuration
├── models/                         # MongoDB Models
│   ├── User.js                     # User schema
│   └── Job.js                      # Job schema
├── routes/                         # API Routes
│   ├── auth.js                     # Authentication routes
│   └── jobs.js                     # Job management routes
├── middleware/                     # Custom Middleware
│   └── auth.js                     # JWT authentication middleware
├── server.js                       # Express server entry point
├── package.json                    # Backend dependencies
├── .env                            # Environment variables
├── .gitignore                      # Git ignore rules
├── README.md                       # Project documentation
└── SETUP.md                        # Quick setup guide
```

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download here](https://www.mongodb.com/try/download/community) or [Atlas here](https://cloud.mongodb.com/)
- **Git** - [Download here](https://git-scm.com/)
- **Code Editor** (VS Code recommended) - [Download here](https://code.visualstudio.com/)

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/mern-job-portal.git

# Navigate to the project directory
cd mern-job-portal
```

### Step 2: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```bash
# Copy the example environment file
cp env.example .env
```

Update the `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/job-portal
# OR for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/job-portal

# JWT Secret (generate a secure random string)
JWT_SECRET=your-super-secret-jwt-key-here

# Server Port
PORT=5000

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:3000
```

### Step 4: Database Setup

#### Option A: MongoDB Atlas (Recommended - Cloud)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com/)
   - Sign up for a free account
   - Create a new cluster (M0 Sandbox - Free tier)

2. **Configure Database Access**
   - Create a database user with read/write permissions
   - Add your IP address to the whitelist (0.0.0.0/0 for development)

3. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Update `MONGODB_URI` in your `.env` file

#### Option B: Local MongoDB

1. **Install MongoDB Community Server**
   - Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Follow installation instructions for your OS

2. **Start MongoDB Service**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

### Step 5: Running the Application

#### Development Mode (Recommended)

Run both backend and frontend concurrently:

```bash
npm run dev:full
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

#### Manual Setup

**Backend only:**
```bash
npm run dev
```

**Frontend only:**
```bash
cd client
npm start
```

### Step 6: Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📚 API Documentation

### Base URL
```
http://localhost:5000
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Job Management Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/jobs` | Get all jobs for current user | Yes |
| POST | `/api/jobs` | Create a new job | Yes |
| PUT | `/api/jobs/:id` | Update a job | Yes |
| DELETE | `/api/jobs/:id` | Delete a job | Yes |
| GET | `/api/jobs/analytics` | Get job analytics | Yes |

### Example API Requests

#### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Create Job (with token)
```bash
POST http://localhost:5000/api/jobs
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "title": "Senior Developer",
  "description": "Looking for an experienced developer",
  "company": "Tech Corp",
  "lastDate": "2024-12-31"
}
```

## 🎯 Usage Guide

### 1. User Registration
1. Navigate to http://localhost:3000
2. Click "Create a new account"
3. Fill in the registration form
4. Click "Create account"

### 2. User Login
1. Enter your email and password
2. Click "Sign in"
3. You'll be redirected to the dashboard

### 3. Job Posting
1. Use the "Job Posting Form" in the dashboard
2. Fill in job details:
   - Job Title
   - Company Name
   - Last Date for Application
   - Job Description
3. Click "Post Job"

### 4. Job Management
1. Navigate to "Job Posted" section
2. View all your posted jobs
3. Edit jobs by clicking the edit icon
4. Delete jobs by clicking the delete icon

### 5. Analytics Dashboard
1. Navigate to "Customer Analysis"
2. View interactive charts and statistics
3. Analyze job posting trends
4. Monitor company performance

### 6. Profile Management
1. Navigate to "Profile" section
2. View your account information
3. See job posting statistics

## 🔐 Authentication Flow

The application uses JWT (JSON Web Token) for secure authentication:

1. **User Registration/Login**: User provides credentials
2. **Server Validation**: Backend validates credentials and generates JWT
3. **Token Storage**: JWT is stored in localStorage
4. **Request Headers**: Token is automatically included in API requests
5. **Route Protection**: Protected routes verify JWT before allowing access
6. **Token Expiry**: Tokens expire after 7 days for security

### Security Features:
- Password hashing with bcryptjs
- JWT token expiration
- Protected API routes
- Input validation and sanitization
- CORS configuration
- Environment variable protection

## 📸 Screenshots

### Login Page
![Login Page](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Login+Page)

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/10B981/FFFFFF?text=Dashboard)

### Job Posting Form
![Job Posting Form](https://via.placeholder.com/800x400/F59E0B/FFFFFF?text=Job+Posting+Form)

### Analytics Dashboard
![Analytics](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Analytics+Dashboard)

## 🧪 Testing

### Manual Testing
1. **Frontend Testing**: Use the web interface at http://localhost:3000
2. **API Testing**: Use Postman or similar tools
3. **Database Testing**: Check MongoDB Atlas dashboard

### API Testing with Postman
1. Import the provided Postman collection
2. Set up environment variables
3. Run the test suite

### Test Cases
- [ ] User registration
- [ ] User login
- [ ] Job creation
- [ ] Job editing
- [ ] Job deletion
- [ ] Analytics data
- [ ] Authentication flow
- [ ] Error handling

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
1. Build the frontend:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `build` folder to your hosting service

### Backend Deployment (Heroku/Railway)
1. Set up environment variables in your hosting platform
2. Deploy the backend code
3. Update CORS settings for production domain

### Database
- Use MongoDB Atlas for production database
- Configure proper security settings
- Set up database backups

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**:
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**:
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Add comments for complex logic
- Write tests for new features
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend library
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Recharts](https://recharts.org/) - Data visualization

## 📞 Support

If you have any questions or need help:

1. **Check the documentation** above
2. **Search existing issues** on GitHub
3. **Create a new issue** with detailed description
4. **Contact the maintainers**

## 🎉 Conclusion

This MERN Job Portal is a complete full-stack application that demonstrates modern web development practices. It includes authentication, CRUD operations, data visualization, and responsive design.

**Happy Coding! 🚀**

---

**Made with ❤️ using the MERN Stack**
