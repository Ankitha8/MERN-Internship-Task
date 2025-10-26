# 🚀 Quick Setup Guide

## ⚡ Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://cloud.mongodb.com/)
- **Git** - [Download](https://git-scm.com/)

## 🏃‍♂️ Quick Start (5 minutes)

### 1. Clone & Install
```bash
# Clone repository
git clone https://github.com/yourusername/mern-job-portal.git
cd mern-job-portal

# Install dependencies
npm install
cd client && npm install && cd ..
```

### 2. Environment Setup
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your settings
# MONGODB_URI=mongodb://localhost:27017/job-portal
# JWT_SECRET=your-secret-key
# PORT=5000
# CLIENT_URL=http://localhost:3000
```

### 3. Start Application
```bash
# Start both backend and frontend
npm run dev:full
```

### 4. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🗄️ MongoDB Setup (Choose One)

### Option A: MongoDB Atlas (Recommended - 2 minutes)
1. **Go to** [MongoDB Atlas](https://cloud.mongodb.com/)
2. **Sign up** for free account
3. **Create cluster** (M0 Sandbox - Free)
4. **Create database user** with read/write permissions
5. **Add IP address** (0.0.0.0/0 for development)
6. **Get connection string** and update `.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/job-portal
   ```

### Option B: Local MongoDB (5 minutes)
1. **Download** [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. **Install** following OS instructions
3. **Start service**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```
4. **Use local connection**:
   ```env
   MONGODB_URI=mongodb://localhost:27017/job-portal
   ```

## 🎯 First Time Usage

### 1. Register Account
- Open http://localhost:3000
- Click "Create a new account"
- Fill registration form
- Click "Create account"

### 2. Login
- Enter email and password
- Click "Sign in"
- Access dashboard

### 3. Post Your First Job
- Use "Job Posting Form"
- Fill job details
- Click "Post Job"

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Backend port 5000 in use?
# Change PORT in .env file
PORT=5001

# Frontend port 3000 in use?
# React will prompt to use different port
```

#### Database Connection Issues
```bash
# Check MongoDB connection string
# Ensure MongoDB service is running
# Verify network access for Atlas
```

#### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install

cd client
rm -rf node_modules package-lock.json
npm install
```

#### Environment Variables
```bash
# Check .env file exists
ls -la .env

# Verify all required variables are set
cat .env
```

### Windows Specific Issues

#### PowerShell Execution Policy
```powershell
# If you get execution policy errors
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Long Path Names
```bash
# Enable long paths in Git
git config --global core.longpaths true
```

## 🚀 Production Deployment

### Frontend (Netlify/Vercel)
```bash
cd client
npm run build
# Deploy 'build' folder
```

### Backend (Heroku/Railway)
```bash
# Set environment variables in hosting platform
# Deploy backend code
# Update CORS settings
```

### Database
- Use MongoDB Atlas for production
- Configure security settings
- Set up backups

## 📱 Mobile Testing

### Chrome DevTools
1. **Open** http://localhost:3000
2. **Press F12** → Toggle device toolbar
3. **Select device** (iPhone, iPad, etc.)
4. **Test responsive design**

### Real Mobile Testing
1. **Find your IP address**:
   ```bash
   ipconfig  # Windows
   ifconfig  # macOS/Linux
   ```
2. **Update CORS** in `.env`:
   ```env
   CLIENT_URL=http://YOUR_IP:3000
   ```
3. **Access** from mobile: `http://YOUR_IP:3000`

## 🧪 Testing Checklist

- [ ] **Backend running** on http://localhost:5000
- [ ] **Frontend running** on http://localhost:3000
- [ ] **Database connected** (check console logs)
- [ ] **Registration works** (create account)
- [ ] **Login works** (sign in)
- [ ] **Job posting works** (create job)
- [ ] **Job management works** (edit/delete)
- [ ] **Analytics works** (view charts)
- [ ] **Responsive design** (mobile view)

## 🆘 Need Help?

1. **Check logs** in terminal for errors
2. **Verify** all prerequisites are installed
3. **Read** full README.md for detailed docs
4. **Open issue** on GitHub with error details

## 🎉 Success!

If everything is working:
- ✅ Backend API responding
- ✅ Frontend loading
- ✅ Database connected
- ✅ Authentication working
- ✅ Job posting functional

**You're ready to use the MERN Job Portal! 🚀**

---

**Quick Reference:**
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **API Docs**: See README.md
- **Full Guide**: README.md
