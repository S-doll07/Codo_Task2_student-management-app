# 🎓 StudentHub – Student Management System

**A modern, interactive and responsive Student Management System built with React, Vite and Firebase.**

StudentHub is designed to simplify student record management through an intuitive dashboard, interactive analytics, attendance tracking and secure administrator authentication. It combines a modern Neon Galaxy interface with practical student management features.

🔗 **GitHub Repository:** https://github.com/S-doll07/Codo_Task2_student-management-app

---

## ✨ Key Features

### 📊 Interactive Dashboard
- Animated dashboard statistics.
- Student count and department overview.
- Interactive analytics charts.
- Department-wise student distribution.
- Academic-year statistics.

### 👨‍🎓 Student Management
- Register new students.
- View student records.
- Edit existing student information.
- Delete student records.
- Search students instantly.
- Filter by department and academic year.
- Sort student records.

### 📅 Attendance Management
- Daily attendance tracking.
- Mark students as Present, Absent or Late.
- Mark all students present.
- View attendance statistics.
- Save attendance records to Firebase Firestore.

### 🔐 Administrator Authentication
- Firebase Email/Password authentication.
- Protected application access.
- Administrator login and logout.

### 📈 Additional Features
- Student profile popup.
- Animated notification system.
- Recent activity timeline.
- CSV export for student records.
- Dark and light mode toggle.
- Interactive sidebar navigation.

### 🌌 Modern UI/UX
- Neon Galaxy animated background.
- Floating particles and twinkling stars.
- Responsive dashboard layout.
- Modern cards, buttons and visual effects.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Structure |
| CSS3 | Styling and animations |
| Lucide React | Icons |
| Recharts | Interactive analytics |
| Firebase Authentication | Administrator login |
| Firebase Firestore | Attendance data storage |
| LocalStorage | Student records and activity persistence |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
student-management-app/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── ActivityTimeline.jsx
│   │   ├── AnimatedStatCard.jsx
│   │   ├── Attendance.jsx
│   │   ├── BackgroundEffects.jsx
│   │   ├── Login.jsx
│   │   ├── Notification.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StudentAnalytics.jsx
│   │   └── StudentProfileModal.jsx
│   │
│   ├── firebase/
│   │   └── firebase.js
│   │
│   ├── hooks/
│   │   └── useStudents.js
│   │
│   ├── utils/
│   │   ├── exportCSV.js
│   │   └── validation.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run StudentHub locally.

### 1. Clone the Repository

```bash
git clone https://github.com/S-doll07/Codo_Task2_student-management-app.git
```

### 2. Navigate to the Project Directory

```bash
cd Codo_Task2_student-management-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Firebase

Create a Firebase project and configure:

- Firebase Authentication with Email/Password sign-in.
- Cloud Firestore database.
- Appropriate Firestore security rules.

Add your Firebase web app configuration to:

```text
src/firebase/firebase.js
```

Do not expose Firebase service-account private keys or administrator passwords.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

---

## 🔒 Security

- Administrator authentication is handled through Firebase Authentication.
- Firestore access is restricted using security rules.
- Administrator credentials should never be committed to GitHub.
- Frontend Firebase configuration is not a substitute for database security rules.

---

## 🎯 Project Objectives

- Simplify student registration and record management.
- Provide meaningful student analytics through interactive charts.
- Improve attendance tracking and monitoring.
- Implement secure administrator authentication.
- Develop a responsive and visually engaging user interface.
- Apply practical React and Firebase development concepts.

---

## 👩‍💻 Developer

**Sarudharshini B**

B.E. Computer Science and Engineering

Interested in Software Development, Artificial Intelligence, Data Science and Web Technologies.

---

## 📌 Project Information

**Project:** StudentHub – Student Management System  
**Category:** React.js Web Application  
**Development Tools:** VS Code, React, Vite, Firebase  
**Version Control:** Git & GitHub

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with creativity, curiosity and code.**
