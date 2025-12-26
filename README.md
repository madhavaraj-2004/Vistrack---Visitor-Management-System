# Mobile-Based Digital Visitor Register System

A MERN stack application for managing visitor records with a mobile-responsive interface. Perfect for academic projects and real-world visitor management.

## Features

- Visitor registration with photo upload
- Auto date/time capture
- Search by name or mobile number
- Filter records by date
- Delete records with confirmation
- Fully responsive design

## Technologies

**Backend:** Node.js, Express.js, MongoDB, Mongoose, Multer  
**Frontend:** React, Vite, Pure CSS

## Quick Start

### Prerequisites

- Node.js (v14+) - [Download](https://nodejs.org/)
- MongoDB Atlas account (free) - [Sign up](https://www.mongodb.com/cloud/atlas)

### Installation

**1. Download & Extract Project**
- Click three dots (⋯) → Download ZIP
- Extract to your folder

**2. Setup Backend**

```bash
cd SERVER
npm install
```

Edit `.env` file with your MongoDB Atlas connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/visitor_register_db
```

Admin credentials
---------------
The project supports a simple admin login for the Admin Panel. Add the following to `SERVER/.env` (defaults used when missing):

```env
ADMIN_USER=admin
ADMIN_PASS=admin
ADMIN_SECRET=change_this_secret
```
Change these values before deploying to production.

**3. Setup Frontend**

```bash
cd CLIENT
npm install
```

**4. Run Application**

Terminal 1 (Backend):
```bash
cd SERVER
npm start
```

Terminal 2 (Frontend):
```bash
cd CLIENT
npm run dev
```

Open browser: `http://localhost:3000`

## Get MongoDB Atlas Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up/Login (free tier available)
3. Create a cluster (free M0 cluster)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Replace `<password>` with your database password
7. Replace `<dbname>` with `visitor_register_db`

Example:
```
mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/visitor_register_db
```

## Project Structure

```
visitor-register-system/
│
├── SERVER/                      # Backend
│   ├── config/
│   │   └── db.js               # MongoDB auto-connection
│   ├── controllers/
│   │   └── visitorController.js
│   ├── models/
│   │   └── Visitor.js          # Auto-creates collection
│   ├── routes/
│   │   └── visitorRoutes.js
│   ├── uploads/                # Auto-created for photos
│   ├── .env                    # Add your MongoDB URI here
│   ├── package.json
│   └── server.js
│
├── CLIENT/                      # Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── VisitorForm.jsx
│   │   │   └── VisitorList.jsx
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## API Endpoints

**Base URL:** `http://localhost:5000/api/visitors`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all visitors |
| GET | `/search?query=name` | Search visitors |
| GET | `/filter?date=YYYY-MM-DD` | Filter by date |
| POST | `/` | Create visitor (multipart/form-data) |
| DELETE | `/:id` | Delete visitor |

## Usage

**Register Visitor:** Fill form → Upload photo → Click Register  
**View Records:** Click "View Visitor Records"  
**Search:** Type name or mobile in search bar  
**Filter Date:** Select date → Click Filter  
**Delete:** Click Delete → Confirm

## Testing

Run both servers and test:
- Register multiple visitors
- Search by name/mobile
- Filter by date
- Delete records
- Test on mobile, tablet, desktop

Sample test data available in `SAMPLE_TEST_DATA.md`

## Troubleshooting

**MongoDB Connection Failed:**
- Check internet connection
- Verify MongoDB URI in `.env`
- Ensure password has no special characters or encode them
- Whitelist your IP in MongoDB Atlas Network Access

**Port Already in Use:**
- Close other apps using ports 5000/3000
- Or change PORT in `.env`

**CORS Issues:**
- Ensure backend runs on port 5000
- Ensure frontend runs on port 3000

## Documentation Files

- `SETUP_INSTRUCTIONS.md` - Detailed setup guide
- `SAMPLE_TEST_DATA.md` - Test scenarios
- `VIVA_QUESTIONS_AND_ANSWERS.md` - Academic viva prep
- `PROJECT_STRUCTURE.txt` - Architecture details

## Academic Info

This M.Sc Computer Science project demonstrates:
- MVC architecture
- RESTful API design
- MongoDB CRUD operations
- Responsive design with pure CSS
- File upload handling

## License

Educational/Academic use

---

**Note:** Database and collections are created automatically when you first register a visitor. No manual database setup needed with MongoDB Atlas!

Developed By Madhavaraj
M.Sc., Computer Science Final Year Student 2024 - 2026 batch at GAC(A) SALEM 7
Contact: instagram:madhav_0010, Whatsapp:6369799434