
import { useState, useEffect } from "react";

import {
  Users,
  Building2,
  GraduationCap,
  CalendarDays,
  Sun,
  Moon,
  Menu
} from "lucide-react";

import AnimatedStatCard from "./components/AnimatedStatCard";
import BackgroundEffects from "./components/BackgroundEffects";
import "./App.css";
import StudentAnalytics from "./components/StudentAnalytics";
import StudentProfileModal from "./components/StudentProfileModal";
import Notification from "./components/Notification";
import ActivityTimeline from "./components/ActivityTimeline";
import Sidebar from "./components/Sidebar";
import Attendance from "./components/Attendance";
import ExamMarks from "./components/ExamMarks";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase/firebase";
import Login from "./components/Login";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentApi";

const emptyForm = {
  studentId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  year: "",
};

function App() {
  // ==============================
  // STUDENT DATA
  // ==============================

  const [students, setStudents] = useState([]);

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [editingId, setEditingId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [notification, setNotification] = useState(null);

  const [activities, setActivities] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("studentHubActivities")
      ) || [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState(
    () => localStorage.getItem("studentHubTheme") || "dark"
  );

  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // ==============================
  // NAVIGATION
  // ==============================

  const navigateToSection = (sectionId) => {
    setActiveSection(sectionId);

    const target = document.getElementById(sectionId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    } else {
      console.error("Section not found:", sectionId);
    }
  };

  // ==============================
  // LOAD STUDENTS FROM MYSQL API
  // ==============================

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.error("Failed to load students:", error);

        showNotification(
          "error",
          "Loading Failed",
          "Unable to load student records from the server."
        );
      }
    };

    loadStudents();
  }, []);

  // ==============================
  // LOCAL STORAGE
  // ==============================

  useEffect(() => {
    localStorage.setItem(
      "studentHubActivities",
      JSON.stringify(activities)
    );
  }, [activities]);

  useEffect(() => {
    localStorage.setItem("studentHubTheme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // ==============================
  // FIREBASE AUTHENTICATION
  // ==============================

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ==============================
  // NOTIFICATIONS
  // ==============================

  const showNotification = (type, title, message) => {
    setNotification({
      id: Date.now(),
      type,
      title,
      message,
    });
  };

  // ==============================
  // ACTIVITY TRACKING
  // ==============================

  const addActivity = (type, title, description) => {
    const newActivity = {
      id: Date.now(),
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
    };

    setActivities((prev) => [newActivity, ...prev].slice(0, 20));
  };

  // ==============================
  // HANDLE INPUT CHANGES
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ==============================
  // FORM VALIDATION
  // ==============================

  const validateForm = () => {
    const newErrors = {};

    if (!form.studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    }

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!form.department) {
      newErrors.department = "Select a department";
    }

    if (!form.year) {
      newErrors.year = "Select academic year";
    }

    const duplicateId = students.some(
      (student) =>
        student.studentId?.toLowerCase() ===
          form.studentId.trim().toLowerCase() &&
        student.id !== editingId
    );

    if (duplicateId) {
      newErrors.studentId = "Student ID already exists";
    }

    const duplicateEmail = students.some(
      (student) =>
        student.email?.toLowerCase() ===
          form.email.trim().toLowerCase() &&
        student.id !== editingId
    );

    if (duplicateEmail) {
      newErrors.email = "Email is already registered";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ==============================
  // ADD OR UPDATE STUDENT
  // ==============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const studentData = {
      ...form,
      studentId: form.studentId.trim(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
    };

    try {
      if (editingId !== null) {
        await updateStudent(editingId, studentData);
      } else {
        await addStudent(studentData);
      }

      const updatedStudents = await getStudents();
      setStudents(updatedStudents);

      showNotification(
        "success",
        editingId !== null ? "Student Updated!" : "Student Registered!",
        editingId !== null
          ? "Student details have been updated successfully."
          : "A new student has been registered successfully."
      );

      addActivity(
        editingId !== null ? "update" : "add",
        editingId !== null ? "Student Updated" : "New Student Registered",
        `${studentData.name} (${studentData.studentId})`
      );

      resetForm();
    } catch (error) {
      console.error("Student operation failed:", error);

      showNotification(
        "error",
        "Operation Failed",
        error.message || "Unable to save student details."
      );
    }
  };

  // ==============================
  // RESET FORM
  // ==============================

  const resetForm = () => {
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
  };

  // ==============================
  // EDIT STUDENT
  // ==============================

  const handleEdit = (student) => {
    setForm({
      studentId: student.studentId || "",
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      department: student.department || "",
      year: student.year || "",
    });

    setEditingId(student.id);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==============================
  // DELETE STUDENT
  // ==============================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const deletedStudent = students.find(
      (student) => student.id === id
    );

    try {
      await deleteStudent(id);

      const updatedStudents = await getStudents();
      setStudents(updatedStudents);

      if (deletedStudent) {
        addActivity(
          "delete",
          "Student Deleted",
          `${deletedStudent.name} (${deletedStudent.studentId})`
        );
      }

      showNotification(
        "success",
        "Student Deleted!",
        "The student record has been deleted successfully."
      );

      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      console.error("Delete operation failed:", error);

      showNotification(
        "error",
        "Delete Failed",
        error.message || "Unable to delete student."
      );
    }
  };

  // ==============================
  // VIEW STUDENT PROFILE
  // ==============================

  const handleViewProfile = (student) => {
    setSelectedStudent(student);
  };

  // ==============================
  // LOGOUT
  // ==============================

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setSelectedStudent(null);
      setNotification(null);
    } catch (error) {
      console.error("Logout failed:", error);

      showNotification(
        "error",
        "Logout Failed",
        "Unable to log out. Please try again."
      );
    }
  };

  // ==============================
  // DEPARTMENT AND YEAR OPTIONS
  // ==============================

  const departments = [
    ...new Set(
      students.map((student) => student.department).filter(Boolean)
    )
  ].sort();

  const academicYearOptions = [
    "First Year",
    "Second Year",
    "Third Year",
    "Fourth Year"
  ];

  // ==============================
  // ADVANCED SEARCH, FILTER & SORT
  // ==============================

  const filteredStudents = students
    .filter((student) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch = [
        student.studentId,
        student.name,
        student.email,
        student.phone,
        student.department,
        student.year
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText);

      const matchesDepartment =
        departmentFilter === "All" ||
        student.department === departmentFilter;

      const matchesYear =
        yearFilter === "All" ||
        student.year === yearFilter;

      return matchesSearch && matchesDepartment && matchesYear;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return (a.name || "").localeCompare(b.name || "");

        case "name-desc":
          return (b.name || "").localeCompare(a.name || "");

        case "id":
          return (a.studentId || "").localeCompare(
            b.studentId || "",
            undefined,
            { numeric: true }
          );

        case "department":
          return (a.department || "").localeCompare(b.department || "");

        case "year":
          return (
            academicYearOptions.indexOf(a.year) -
            academicYearOptions.indexOf(b.year)
          );

        default:
          return 0;
      }
    });

  // ==============================
  // CLEAR FILTERS
  // ==============================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setYearFilter("All");
    setSortBy("default");
  };

  // ==============================
  // EXPORT CSV
  // ==============================

  const exportToCSV = () => {
    if (students.length === 0) {
      showNotification(
        "warning",
        "No Records Found",
        "Register students before exporting."
      );
      return;
    }

    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Academic Year",
    ];

    const rows = students.map((student) => [
      student.studentId,
      student.name,
      student.email,
      student.phone,
      student.department,
      student.year,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "StudentHub_Student_Records.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showNotification(
      "success",
      "Export Successful!",
      "Student records have been downloaded as CSV."
    );
  };

  // ==============================
  // DASHBOARD STATISTICS
  // ==============================

  const totalStudents = students.length;

  const totalDepartments = new Set(
    students
      .map((student) => student.department?.trim())
      .filter(Boolean)
  ).size;

  const firstYearStudents = students.filter(
    (student) =>
      student.year?.trim().toLowerCase() === "first year"
  ).length;

  const academicYears = new Set(
    students
      .map((student) => student.year?.trim())
      .filter(Boolean)
  ).size;

  // ==============================
  // AUTHENTICATION CHECK
  // ==============================

  if (authLoading) {
    return (
      <div className="auth-loading">
        Checking administrator session...
      </div>
    );
  }

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  // ==============================
  // APPLICATION UI
  // ==============================

  return (
    <div className={`app ${theme}-theme`}>

      <Sidebar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <BackgroundEffects />

      <Notification
        key={notification?.id}
        notification={notification}
        onClose={() => setNotification(null)}
      />

      {/* ==============================
          HEADER
      ============================== */}

      <header className="topbar">

        <div className="brand">
          <div className="brand-icon">S</div>

          <div>
            <h2>StudentHub</h2>
            <span>Student Management System</span>
          </div>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <span>Admin Dashboard</span>
          </div>
        </div>

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

        <button
          type="button"
          className="theme-toggle"
          onClick={() =>
            setTheme((prev) => prev === "dark" ? "light" : "dark")
          }
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <button
          type="button"
          className="sidebar-menu-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

      </header>

      <main className="container">

        {/* ==============================
            WELCOME SECTION
        ============================== */}

        <section className="welcome">

          <div>
            <p className="eyebrow">OVERVIEW</p>

            <h1>Student Dashboard</h1>

            <p>
              Manage student registrations and academic
              information in one place.
            </p>
          </div>

          <div className="welcome-icon">🎓</div>

        </section>

        {/* ==============================
            DASHBOARD STATISTICS
        ============================== */}

        <div className="dashboard-stats" id="dashboard">

          <AnimatedStatCard
            title="Total Students"
            value={totalStudents}
            icon={Users}
            accent="#48D9F0"
            subtitle="Registered students"
          />

          <AnimatedStatCard
            title="Departments"
            value={totalDepartments}
            icon={Building2}
            accent="#53E5C0"
            subtitle="Departments represented"
          />

          <AnimatedStatCard
            title="First Year"
            value={firstYearStudents}
            icon={GraduationCap}
            accent="#B89AFF"
            subtitle="First-year students"
          />

          <AnimatedStatCard
            title="Academic Years"
            value={academicYears}
            icon={CalendarDays}
            accent="#FFCA78"
            subtitle="Years represented"
          />

        </div>

        {/* ==============================
            ANALYTICS
        ============================== */}

        <div id="analytics">
          <StudentAnalytics students={students} />
        </div>

        {/* ==============================
            RECENT ACTIVITY
        ============================== */}

        <div id="activity">
          <ActivityTimeline activities={activities} />
        </div>

        {/* ==============================
            ATTENDANCE
        ============================== */}

        <Attendance students={students} />

        {/* ==============================
            STUDENT REGISTRATION FORM
        ============================== */}

        <section className="panel" id="register">

          <div className="section-heading">

            <div>
              <p className="eyebrow">STUDENT DETAILS</p>

              <h2>
                {editingId !== null
                  ? "Edit Student"
                  : "Register New Student"}
              </h2>
            </div>

            <span className="form-badge">
              {editingId !== null ? "EDIT MODE" : "NEW ENTRY"}
            </span>

          </div>

          <form onSubmit={handleSubmit} noValidate>

            <div className="form-grid">

              <div className="field">
                <label>Student ID *</label>

                <input
                  name="studentId"
                  placeholder="e.g. STU001"
                  value={form.studentId}
                  onChange={handleChange}
                />

                {errors.studentId && (
                  <small>{errors.studentId}</small>
                )}
              </div>

              <div className="field">
                <label>Full Name *</label>

                <input
                  name="name"
                  placeholder="Enter student name"
                  value={form.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <small>{errors.name}</small>
                )}
              </div>

              <div className="field">
                <label>Email Address *</label>

                <input
                  name="email"
                  type="email"
                  placeholder="student@example.com"
                  value={form.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <small>{errors.email}</small>
                )}
              </div>

              <div className="field">
                <label>Phone Number *</label>

                <input
                  name="phone"
                  type="tel"
                  maxLength="10"
                  placeholder="10-digit phone number"
                  value={form.phone}
                  onChange={handleChange}
                />

                {errors.phone && (
                  <small>{errors.phone}</small>
                )}
              </div>

              <div className="field">
                <label>Department *</label>

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Electrical">Electrical</option>
                </select>

                {errors.department && (
                  <small>{errors.department}</small>
                )}
              </div>

              <div className="field">
                <label>Academic Year *</label>

                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                >
                  <option value="">Select Year</option>
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Fourth Year">Fourth Year</option>
                </select>

                {errors.year && (
                  <small>{errors.year}</small>
                )}
              </div>

            </div>

            <div className="form-actions">

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                className="primary-btn"
              >
                {editingId !== null
                  ? "✓ Update Student"
                  : "+ Register Student"}
              </button>

            </div>

          </form>

        </section>

        {/* ==============================
            REGISTERED STUDENTS
        ============================== */}

        <section className="panel student-panel" id="students">

          <div className="section-heading">

            <div>
              <p className="eyebrow">DATABASE</p>

              <h2>Registered Students</h2>

              <p className="subtext">
                View, search and manage student records.
              </p>
            </div>

            <button
              type="button"
              className="export-btn"
              onClick={exportToCSV}
            >
              ↓ Export CSV
            </button>

          </div>

          {/* ADVANCED SEARCH AND FILTERS */}

          <div className="advanced-search-area">

            <div className="search-input-wrapper">
              <span className="search-icon">⌕</span>

              <input
                type="search"
                placeholder="Search by name, ID, email, phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-controls">

              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
              >
                <option value="All">All Departments</option>

                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>

              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="All">All Academic Years</option>

                {academicYearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default Order</option>
                <option value="name">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="id">Student ID</option>
                <option value="department">Department</option>
                <option value="year">Academic Year</option>
              </select>

              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                ↻ Clear
              </button>

            </div>

            <div className="search-results-info">
              <span>
                Showing <strong>{filteredStudents.length}</strong> of{" "}
                <strong>{students.length}</strong> students
              </span>

              <span className="results-indicator">LIVE RESULTS</span>
            </div>

          </div>

          {/* STUDENT TABLE */}

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>STUDENT ID</th>
                  <th>STUDENT DETAILS</th>
                  <th>PHONE</th>
                  <th>DEPARTMENT</th>
                  <th>YEAR</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>

                {filteredStudents.map((student) => (

                  <tr key={student.id}>

                    <td>
                      <strong className="student-id">
                        {student.studentId}
                      </strong>
                    </td>

                    <td>
                      <strong>{student.name}</strong>

                      <span className="email">
                        {student.email}
                      </span>
                    </td>

                    <td>{student.phone}</td>

                    <td>
                      <span className="department-tag">
                        {student.department}
                      </span>
                    </td>

                    <td>{student.year}</td>

                    <td>
                      <div className="actions">

                        <button
                          className="view-btn"
                          type="button"
                          onClick={() => handleViewProfile(student)}
                        >
                          View
                        </button>

                        <button
                          className="edit-btn"
                          type="button"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          type="button"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      {students.length === 0
                        ? "No students registered yet. Add your first student above!"
                        : "No students match your search or selected filters."}
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* ==============================
            EXAM MARKS MANAGEMENT
        ============================== */}

        <ExamMarks students={students} />

        {/* ==============================
            FOOTER
        ============================== */}

        <footer>
          <p>© 2026 StudentHub | Built with React.js</p>
        </footer>

        {selectedStudent && (
          <StudentProfileModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
          />
        )}

      </main>

    </div>
  );
}

export default App;
