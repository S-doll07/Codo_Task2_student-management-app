
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import {
  CalendarDays,
  CheckCircle,
  XCircle,
  Clock,
  Save,
  Users
} from "lucide-react";

import "./Attendance.css";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Attendance({ students = [] }) {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadAttendance = async () => {
      setLoading(true);
      setMessage("");

      try {
        const attendanceQuery = query(
          collection(db, "attendance"),
          where("date", "==", selectedDate)
        );

        const snapshot = await getDocs(attendanceQuery);

        const records = {};

        snapshot.forEach((document) => {
          const data = document.data();
          records[data.studentId] = data.status;
        });

        if (!cancelled) {
          setAttendance(records);
        }
      } catch (error) {
        console.error("Attendance loading error:", error);

        if (!cancelled) {
          setMessage("Unable to load attendance. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAttendance();

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const markAttendance = (studentId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status
    }));
  };

  const markAllPresent = () => {
    const allPresent = {};

    students.forEach((student) => {
      allPresent[student.studentId] = "Present";
    });

    setAttendance(allPresent);
  };

  const handleSave = async () => {
    const markedStudents = students.filter(
      (student) => attendance[student.studentId]
    );

    if (markedStudents.length === 0) {
      setMessage("Please mark attendance for at least one student.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      await Promise.all(
        markedStudents.map((student) => {
          const recordId =
            `${selectedDate}_${encodeURIComponent(student.studentId)}`;

          return setDoc(
            doc(db, "attendance", recordId),
            {
              studentId: student.studentId,
              studentName: student.name,
              date: selectedDate,
              status: attendance[student.studentId],
              updatedAt: serverTimestamp()
            },
            { merge: true }
          );
        })
      );

      setMessage("Attendance saved successfully!");
    } catch (error) {
      console.error("Attendance saving error:", error);
      setMessage("Unable to save attendance. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const presentCount = students.filter(
    (student) => attendance[student.studentId] === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.studentId] === "Absent"
  ).length;

  const lateCount = students.filter(
    (student) => attendance[student.studentId] === "Late"
  ).length;

  const markedCount = presentCount + absentCount + lateCount;

  const percentage = students.length
    ? Math.round((presentCount / students.length) * 100)
    : 0;

  return (
    <section className="attendance-section" id="attendance">
      <div className="attendance-heading">
        <div>
          <span className="attendance-label">STUDENT MANAGEMENT</span>
          <h2>Attendance Management</h2>
          <p>Track and manage daily student attendance.</p>
        </div>

        <div className="attendance-date">
          <CalendarDays size={19} />
          <input
            type="date"
            value={selectedDate}
            max={getTodayDate()}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat">
          <Users />
          <span>Total Students</span>
          <strong>{students.length}</strong>
        </div>

        <div className="attendance-stat present-stat">
          <CheckCircle />
          <span>Present</span>
          <strong>{presentCount}</strong>
        </div>

        <div className="attendance-stat absent-stat">
          <XCircle />
          <span>Absent</span>
          <strong>{absentCount}</strong>
        </div>

        <div className="attendance-stat late-stat">
          <Clock />
          <span>Late</span>
          <strong>{lateCount}</strong>
        </div>

        <div className="attendance-stat percentage-stat">
          <CalendarDays />
          <span>Present Percentage</span>
          <strong>{percentage}%</strong>
        </div>
      </div>

      <div className="attendance-panel">
        <div className="attendance-panel-header">
          <div>
            <h3>Daily Attendance</h3>
            <p>{markedCount} of {students.length} students marked</p>
          </div>

          <button
            className="mark-all-btn"
            type="button"
            onClick={markAllPresent}
            disabled={students.length === 0 || loading}
          >
            <CheckCircle size={17} />
            Mark All Present
          </button>
        </div>

        {loading ? (
          <p className="attendance-message">Loading attendance...</p>
        ) : students.length === 0 ? (
          <p className="attendance-message">
            No students registered yet. Add students first.
          </p>
        ) : (
          <div className="attendance-table-wrapper">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.studentId}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>
                    <td>
                      <div className="attendance-actions">
                        {["Present", "Absent", "Late"].map((status) => (
                          <button
                            key={status}
                            type="button"
                            className={`status-btn ${status.toLowerCase()} ${
                              attendance[student.studentId] === status
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              markAttendance(student.studentId, status)
                            }
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {message && (
          <p className="attendance-message">{message}</p>
        )}

        <div className="attendance-footer">
          <span>{markedCount} students marked</span>

          <button
            className="save-attendance-btn"
            type="button"
            onClick={handleSave}
            disabled={saving || loading || students.length === 0}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Attendance"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Attendance;
