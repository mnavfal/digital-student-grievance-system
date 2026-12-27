# Backend Setup

## Quick Start

### First Time Setup
```bash
# Run the setup script
setup.bat

# Edit .env with your configuration
notepad .env

# Install dependencies
npm install

# Start the server
npm run dev
```

---

## Configuration Files

### Template Files (Tracked in Git)
- `server.template.js` - Copy this to create `server.js`
- `config/database.template.js` - Copy this to create `config/database.js`
- `.env.example` - Copy this to create `.env`

### Your Local Files (NOT Tracked in Git)
- `server.js` - Your custom server configuration
- `config/database.js` - Your custom database configuration
- `.env` - Your environment variables and credentials

---

## Environment Variables

Edit `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/grievance_system
JWT_SECRET=your_secret_key_here

# Email (optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

## Available Scripts

```bash
npm start       # Start server (production)
npm run dev     # Start server with nodemon (development)
node test-backend.js  # Test backend configuration
```

---

## Project Structure

```
backend/
├── config/
│   ├── database.js          # Your local DB config (not tracked)
│   ├── database.template.js # Template (tracked)
│   └── email.js
├── controllers/
│   ├── authController.js
│   ├── complaintController.js
│   ├── feedbackController.js
│   ├── tagController.js
│   └── userController.js
├── middleware/
│   ├── auth.js
│   └── upload.js
├── models/
│   ├── Complaint.js
│   ├── Feedback.js
│   ├── Tag.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── complaintRoutes.js
│   ├── feedbackRoutes.js
│   ├── tagRoutes.js
│   └── userRoutes.js
├── uploads/
├── .env                     # Your local env (not tracked)
├── .env.example            # Template (tracked)
├── server.js               # Your local server (not tracked)
├── server.template.js      # Template (tracked)
├── setup.bat               # Setup script
└── package.json
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Complaints
- `GET /api/complaints/my-complaints` - Get student complaints
- `GET /api/complaints/assigned` - Get officer assigned complaints
- `GET /api/complaints/all` - Get all complaints (admin)
- `GET /api/complaints/all?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&category=Network` - Filter complaints
- `POST /api/complaints` - Create complaint
- `PUT /api/complaints/:id/status` - Update status
- `PUT /api/complaints/:id/resolve` - Resolve complaint
- `GET /api/complaints/analytics` - Get analytics

### Tags
- `GET /api/tags` - Get all tags
- `POST /api/tags` - Create tag
- `PUT /api/tags/:id` - Update tag
- `DELETE /api/tags/:id` - Delete tag

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback/complaint/:id` - Get feedback by complaint

### Users
- `GET /api/users/officers` - Get all officers
- `GET /api/users/students` - Get all students
- `GET /api/users/stats` - Get user statistics

### Health Check
- `GET /api/health` - Check server and database status

---

## Troubleshooting

### MongoDB Connection Error
1. Make sure MongoDB is running
2. Check MONGODB_URI in `.env`
3. Run `node test-backend.js` to diagnose

### Port Already in Use
Change PORT in `.env` to another port (e.g., 5001)

### Module Not Found
Run `npm install` to install dependencies

---

## Need Help?

See documentation:
- `../BACKEND_DEBUG_GUIDE.md` - Debugging guide
- `../SYSTEM_CONFIG_GUIDE.md` - Configuration guide
- `../GITIGNORE_SUMMARY.md` - Git setup guide
