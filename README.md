## Campus Facility Complaint Management System

Study reference for the MT2 practical brief. The brief says students must build the exam independently; use this project to practise the file structure and understand the flow, then create your own exam implementation.

## Stack

- Frontend: React, Vite, React Router, Fetch API
- Backend: Node.js, Express, Mongoose
- Database: MongoDB database CampusComplaintDB, collection complaints

## Where each file goes

Create/open the fsd3-mt2 root folder in VS Code. Under it, create frontend and backend. Put every file at the matching path below; keep the spelling and capitalization exactly as shown.
fsd3-mt2/
├── .gitignore
├── README.md
├── frontend/
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── ComplaintForm.jsx
│       │   ├── ComplaintList.jsx
│       │   └── StatusBadge.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── SubmitComplaint.jsx
│       │   ├── Complaints.jsx
│       │   └── ComplaintDetails.jsx
│       └── services/
│           ├── complaint.service.js
│           └── dashboard.service.js
└── backend/
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── server.js
    ├── config/db.js
    ├── models/Complaint.js
    ├── controllers/
    │   ├── complaint.controller.js
    │   └── dashboard.controller.js
    └── routes/
        ├── complaint.routes.js
        └── dashboard.routes.js
Each filename in this project contains the code for that exact path. For example, put Complaint.js inside backend/models/, and ComplaintForm.jsx inside frontend/src/components/.

## Run locally

1. Install Node.js 20.19+ or 22.12+ and MongoDB Community Server, or create a MongoDB Atlas database.
2. Start MongoDB locally if using the local URI in the example.
3. In VS Code, open two terminals at the project root.
4. In terminal 1:
   Copy-Item backend/.env.example backend/.env
   cd backend
   npm install
   npm run dev
5. In terminal 2, from the project root:
   Copy-Item frontend/.env.example frontend/.env
   cd frontend
   npm install
   npm run dev
6. Open the Vite URL shown in terminal 2, normally http://localhost:5173.
7. Change VITE_STUDENT_NAME and VITE_STUDENT_ROLL_NUMBER in frontend/.env to the required footer values. Restart Vite after changing environment values.

## MongoDB Atlas 

Replace MONGODB_URI in backend/.env with your own Atlas connection string. Add the database name at the end, for example ...mongodb.net/CampusComplaintDB. Never commit the real .env file or share its credentials.

## API routes

Method	Route	Action
POST	/api/complaints	Create complaint (status defaults to Pending)
GET	/api/complaints	List complaints
GET	/api/complaints/:id	Get one complaint
PUT	/api/complaints/:id	Update complaint fields/status
DELETE	/api/complaints/:id	Delete complaint
GET	/api/dashboard	Get total/pending/in-progress/resolved counts

## GitHub submission

From the root folder after reviewing your files:

git init
git add .
git commit -m "Build campus complaint management app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fsd3-mt2.git
git push -u origin main

Replace YOUR-USERNAME with your GitHub username. Confirm both frontend and backend appear on GitHub, then submit that repository URL in the quiz form. Do not push node_modules, .env, credentials, or secrets.

## Deployment note

The brief awards marks for Render deployment but does not give detailed deployment steps. Deploy the backend as a Node web service and the frontend as a static site. Set MONGODB_URI and CLIENT_ORIGIN in the backend service environment; set VITE_API_URL to the deployed backend URL plus /api before building the frontend. Do not put MongoDB credentials in frontend variables.

## Brief wording to check

The detailed requirements describe a complaint system, while the evaluation rows say “Event REST APIs” and “Student Registration REST APIs,” and the last paragraph says “Campus Event Registration System.” Confirm with the instructor whether those are template leftovers.