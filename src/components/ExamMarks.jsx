
import { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";

import {
  getExamMarks,
  addExamMark,
  updateExamMark,
  deleteExamMark,
} from "../services/examApi";

import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  X,
  GraduationCap,
  FileText,
  Download,
} from "lucide-react";

import "./ExamMarks.css";

const emptyForm = {
  student_id: "",
  exam_name: "",
  subject: "",
  semester: "",
  marks_obtained: "",
  max_marks: "100",
  exam_date: new Date().toISOString().slice(0, 10),
};

function ExamMarks({ students = [] }) {
  const [examMarks, setExamMarks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Student selected for PDF report
  const [selectedReportStudent, setSelectedReportStudent] = useState("");

  // ==============================
  // LOAD EXAM MARKS
  // ==============================

  const loadExamMarks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getExamMarks();
      setExamMarks(data);
    } catch (err) {
      setError(err.message || "Unable to load exam marks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExamMarks();
  }, []);

  // ==============================
  // HANDLE FORM CHANGES
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  // ==============================
  // RESET FORM
  // ==============================

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  // ==============================
  // ADD OR UPDATE EXAM MARKS
  // ==============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const obtained = Number(form.marks_obtained);
    const maximum = Number(form.max_marks);

    if (!form.student_id) {
      setError("Please select a student.");
      return;
    }

    if (
      !form.exam_name.trim() ||
      !form.subject.trim() ||
      !form.semester.trim() ||
      !form.exam_date
    ) {
      setError("Please complete all exam details.");
      return;
    }

    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(maximum) ||
      obtained < 0 ||
      maximum <= 0 ||
      obtained > maximum
    ) {
      setError(
        "Enter valid marks. Obtained marks cannot exceed maximum marks."
      );
      return;
    }

    const examData = {
      student_id: Number(form.student_id),
      exam_name: form.exam_name.trim(),
      subject: form.subject.trim(),
      semester: form.semester.trim(),
      marks_obtained: obtained,
      max_marks: maximum,
      exam_date: form.exam_date,
    };

    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (editingId !== null) {
        await updateExamMark(editingId, examData);
        setMessage("Exam marks updated successfully!");
      } else {
        await addExamMark(examData);
        setMessage("Exam marks added successfully!");
      }

      resetForm();
      await loadExamMarks();
    } catch (err) {
      setError(err.message || "Unable to save exam marks.");
    } finally {
      setSaving(false);
    }
  };

  // ==============================
  // EDIT EXAM MARKS
  // ==============================

  const handleEdit = (mark) => {
    setForm({
      student_id: String(mark.student_id),
      exam_name: mark.exam_name || "",
      subject: mark.subject || "",
      semester: mark.semester || "",
      marks_obtained: String(mark.marks_obtained ?? ""),
      max_marks: String(mark.max_marks ?? "100"),
      exam_date: String(mark.exam_date || "").slice(0, 10),
    });

    setEditingId(mark.id);
    setError("");
    setMessage("");

    document.getElementById("exam-marks")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==============================
  // DELETE EXAM MARKS
  // ==============================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this exam record?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteExamMark(id);
      setMessage("Exam record deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await loadExamMarks();
    } catch (err) {
      setError(err.message || "Unable to delete exam record.");
    }
  };

  // ==============================
  // SEARCH EXAM RECORDS
  // ==============================

  const filteredMarks = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return examMarks.filter((mark) =>
      [
        mark.student_name,
        mark.student_code,
        mark.exam_name,
        mark.subject,
        mark.semester,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText)
    );
  }, [examMarks, search]);

  // ==============================
  // AVERAGE PERCENTAGE
  // ==============================

  const averagePercentage = examMarks.length
    ? examMarks.reduce((total, mark) => {
        const max = Number(mark.max_marks);
        const obtained = Number(mark.marks_obtained);

        return total + (max > 0 ? (obtained / max) * 100 : 0);
      }, 0) / examMarks.length
    : 0;

  // ==============================
  // GENERATE INDIVIDUAL PDF REPORT
  // ==============================

  const handleDownloadPDF = () => {
    if (!selectedReportStudent) {
      setError("Please select a student for the PDF report.");
      return;
    }

    const student = students.find(
      (item) => String(item.id) === String(selectedReportStudent)
    );

    if (!student) {
      setError("Student details could not be found.");
      return;
    }

    const studentMarks = examMarks
      .filter(
        (mark) => String(mark.student_id) === String(student.id)
      )
      .sort((a, b) =>
        String(a.exam_date).localeCompare(String(b.exam_date))
      );

    if (studentMarks.length === 0) {
      setError("No exam records found for this student.");
      return;
    }

    try {
      setError("");

      const doc = new jsPDF();

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Calculate overall performance
      const totalObtained = studentMarks.reduce(
        (sum, mark) => sum + Number(mark.marks_obtained),
        0
      );

      const totalMaximum = studentMarks.reduce(
        (sum, mark) => sum + Number(mark.max_marks),
        0
      );

      const overallPercentage =
        totalMaximum > 0
          ? (totalObtained / totalMaximum) * 100
          : 0;

      // ==============================
      // PDF HEADER
      // ==============================

      doc.setFillColor(35, 20, 48);
      doc.rect(0, 0, pageWidth, 43, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(23);

      doc.text("StudentHub", 14, 17);

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");

      doc.text("STUDENT ACADEMIC PERFORMANCE REPORT", 14, 26);

      doc.setFontSize(9);
      doc.text(
        `Generated: ${new Date().toLocaleDateString("en-IN")}`,
        14,
        35
      );

      // ==============================
      // STUDENT DETAILS
      // ==============================

      let y = 55;

      doc.setTextColor(125, 65, 105);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);

      doc.text("STUDENT INFORMATION", 14, y);

      y += 10;

      doc.setTextColor(45, 35, 50);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");

      doc.text(`Student Name: ${student.name || "-"}`, 14, y);
      doc.text(`Student ID: ${student.studentId || "-"}`, 110, y);

      y += 8;

      doc.text(`Department: ${student.department || "-"}`, 14, y);
      doc.text(`Academic Year: ${student.year || "-"}`, 110, y);

      // ==============================
      // PERFORMANCE SUMMARY
      // ==============================

      y += 15;

      doc.setFillColor(249, 240, 247);
      doc.roundedRect(14, y - 5, pageWidth - 28, 27, 3, 3, "F");

      doc.setTextColor(100, 45, 90);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);

      doc.text(
        `Total Obtained: ${totalObtained.toFixed(2)}`,
        19,
        y + 4
      );

      doc.text(
        `Maximum Marks: ${totalMaximum.toFixed(2)}`,
        83,
        y + 4
      );

      doc.text(
        `Overall: ${overallPercentage.toFixed(2)}%`,
        148,
        y + 4
      );

      y += 34;

      // ==============================
      // EXAM TABLE HEADER
      // ==============================

      const drawTableHeader = () => {
        doc.setFillColor(65, 39, 72);
        doc.rect(12, y - 6, pageWidth - 24, 10, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);

        doc.text("EXAM", 14, y);
        doc.text("SUBJECT", 48, y);
        doc.text("SEMESTER", 91, y);
        doc.text("MARKS", 126, y);
        doc.text("%", 153, y);
        doc.text("DATE", 171, y);

        y += 10;
      };

      drawTableHeader();

      // ==============================
      // EXAM TABLE ROWS
      // ==============================

      studentMarks.forEach((mark, index) => {
        if (y > pageHeight - 25) {
          doc.addPage();
          y = 20;
          drawTableHeader();
        }

        const obtained = Number(mark.marks_obtained);
        const maximum = Number(mark.max_marks);

        const percentage =
          maximum > 0 ? (obtained / maximum) * 100 : 0;

        const examName = String(mark.exam_name || "-").slice(0, 18);
        const subject = String(mark.subject || "-").slice(0, 22);
        const semester = String(mark.semester || "-").slice(0, 15);
        const date = String(mark.exam_date || "").slice(0, 10);

        if (index % 2 === 0) {
          doc.setFillColor(250, 246, 250);
          doc.rect(12, y - 6, pageWidth - 24, 10, "F");
        }

        doc.setTextColor(55, 45, 60);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);

        doc.text(examName, 14, y);
        doc.text(subject, 48, y);
        doc.text(semester, 91, y);
        doc.text(`${obtained}/${maximum}`, 126, y);
        doc.text(`${percentage.toFixed(1)}%`, 153, y);
        doc.text(date, 171, y);

        y += 10;
      });

      // ==============================
      // PERFORMANCE REMARK
      // ==============================

      if (y > pageHeight - 35) {
        doc.addPage();
        y = 25;
      }

      y += 8;

      let performanceRemark = "Needs Improvement";

      if (overallPercentage >= 90) {
        performanceRemark = "Outstanding Performance";
      } else if (overallPercentage >= 75) {
        performanceRemark = "Very Good Performance";
      } else if (overallPercentage >= 60) {
        performanceRemark = "Good Performance";
      } else if (overallPercentage >= 50) {
        performanceRemark = "Satisfactory Performance";
      }

      doc.setTextColor(125, 65, 105);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);

      doc.text("OVERALL PERFORMANCE", 14, y);

      y += 9;

      doc.setTextColor(55, 45, 60);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);

      doc.text(`Result: ${performanceRemark}`, 14, y);
      doc.text(
        `Overall Percentage: ${overallPercentage.toFixed(2)}%`,
        110,
        y
      );

      // ==============================
      // PDF FOOTER
      // ==============================

      const pageCount = doc.getNumberOfPages();

      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);

        doc.setDrawColor(220, 205, 220);
        doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

        doc.setFontSize(8);
        doc.setTextColor(120, 110, 125);

        doc.text(
          "StudentHub | Academic Report",
          14,
          pageHeight - 9
        );

        doc.text(
          `Page ${i} of ${pageCount}`,
          pageWidth - 14,
          pageHeight - 9,
          { align: "right" }
        );
      }

      // ==============================
      // DOWNLOAD PDF
      // ==============================

      const safeStudentId = String(
        student.studentId || student.id
      ).replace(/[^a-zA-Z0-9_-]/g, "_");

      doc.save(`StudentHub_Report_${safeStudentId}.pdf`);

      setMessage(
        `PDF report generated successfully for ${student.name}!`
      );

    } catch (err) {
      console.error("PDF generation failed:", err);
      setError("Unable to generate PDF report. Please try again.");
    }
  };

  // ==============================
  // APPLICATION UI
  // ==============================

  return (
    <section className="panel exam-panel" id="exam-marks">

      <div className="exam-heading">
        <div>
          <p className="eyebrow">ACADEMIC PERFORMANCE</p>

          <h2>
            <GraduationCap size={25} />
            Exam Marks Management
          </h2>

          <p className="subtext">
            Record, update and monitor student examination results.
          </p>
        </div>

        <button
          type="button"
          className="exam-refresh-btn"
          onClick={loadExamMarks}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* SUMMARY */}

      <div className="exam-summary">

        <div className="exam-summary-card">
          <span>Total Exam Records</span>
          <strong>{examMarks.length}</strong>
        </div>

        <div className="exam-summary-card">
          <span>Students Registered</span>
          <strong>{students.length}</strong>
        </div>

        <div className="exam-summary-card">
          <span>Average Percentage</span>
          <strong>{averagePercentage.toFixed(1)}%</strong>
        </div>

      </div>

      {/* EXAM FORM */}

      <div className="exam-form-container">

        <div className="exam-form-heading">
          <h3>
            {editingId !== null ? "Edit Exam Record" : "Add Exam Marks"}
          </h3>

          {editingId !== null && (
            <button
              type="button"
              className="exam-cancel-btn"
              onClick={resetForm}
            >
              <X size={16} />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>

          <div className="exam-form-grid">

            <div className="exam-field">
              <label>Student *</label>

              <select
                name="student_id"
                value={form.student_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Student</option>

                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.studentId} - {student.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="exam-field">
              <label>Exam Name *</label>

              <input
                name="exam_name"
                value={form.exam_name}
                onChange={handleChange}
                placeholder="e.g. Internal Assessment 1"
                required
              />
            </div>

            <div className="exam-field">
              <label>Subject *</label>

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. Data Structures"
                required
              />
            </div>

            <div className="exam-field">
              <label>Semester *</label>

              <select
                name="semester"
                value={form.semester}
                onChange={handleChange}
                required
              >
                <option value="">Select Semester</option>

                {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                  <option key={semester} value={`Semester ${semester}`}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div className="exam-field">
              <label>Marks Obtained *</label>

              <input
                type="number"
                name="marks_obtained"
                min="0"
                step="0.01"
                value={form.marks_obtained}
                onChange={handleChange}
                placeholder="e.g. 85"
                required
              />
            </div>

            <div className="exam-field">
              <label>Maximum Marks *</label>

              <input
                type="number"
                name="max_marks"
                min="0.01"
                step="0.01"
                value={form.max_marks}
                onChange={handleChange}
                required
              />
            </div>

            <div className="exam-field">
              <label>Exam Date *</label>

              <input
                type="date"
                name="exam_date"
                value={form.exam_date}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {form.marks_obtained !== "" &&
            Number(form.max_marks) > 0 &&
            Number(form.marks_obtained) <= Number(form.max_marks) && (
              <div className="exam-live-percentage">
                Calculated Percentage:{" "}
                <strong>
                  {(
                    (Number(form.marks_obtained) /
                      Number(form.max_marks)) *
                    100
                  ).toFixed(2)}
                  %
                </strong>
              </div>
            )}

          {error && (
            <p className="exam-message exam-error">{error}</p>
          )}

          {message && (
            <p className="exam-message exam-success">{message}</p>
          )}

          <button
            type="submit"
            className="exam-submit-btn"
            disabled={saving || students.length === 0}
          >
            <Plus size={18} />

            {saving
              ? "Saving..."
              : editingId !== null
                ? "Update Exam Marks"
                : "Save Exam Marks"}
          </button>

          {students.length === 0 && (
            <p className="exam-hint">
              Register students before adding examination marks.
            </p>
          )}

        </form>
      </div>

      {/* EXAMINATION RECORDS */}

      <div className="exam-records">

        <div className="exam-records-heading">

          <div>
            <h3>
              <FileText size={20} />
              Examination Records
            </h3>

            <p>Search and manage saved exam results.</p>
          </div>

          <div className="exam-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search student, subject or exam..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        {/* INDIVIDUAL STUDENT PDF REPORT */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            margin: "18px 0",
          }}
        >
          <select
            value={selectedReportStudent}
            onChange={(e) => {
              setSelectedReportStudent(e.target.value);
              setError("");
              setMessage("");
            }}
            style={{
              minWidth: "220px",
              padding: "11px 14px",
              borderRadius: "10px",
              border: "1px solid rgba(220, 160, 190, 0.35)",
              background: "#291b32",
              color: "#ffffff",
            }}
          >
            <option value="">Select Student for PDF</option>

            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.studentId} - {student.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={!selectedReportStudent || loading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "9px",
              padding: "11px 18px",
              border: "none",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #a64d78, #70416f)",
              color: "#ffffff",
              fontWeight: "600",
              cursor: selectedReportStudent ? "pointer" : "not-allowed",
              opacity: selectedReportStudent ? 1 : 0.55,
            }}
          >
            <Download size={17} />
            Download PDF Report
          </button>
        </div>

        {/* TABLE */}

        <div className="exam-table-wrapper">

          <table className="exam-table">

            <thead>
              <tr>
                <th>STUDENT</th>
                <th>EXAM</th>
                <th>SUBJECT</th>
                <th>SEMESTER</th>
                <th>MARKS</th>
                <th>PERCENTAGE</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredMarks.map((mark) => {
                const percentage =
                  Number(mark.max_marks) > 0
                    ? (Number(mark.marks_obtained) /
                        Number(mark.max_marks)) *
                      100
                    : 0;

                return (
                  <tr key={mark.id}>

                    <td>
                      <strong>{mark.student_name}</strong>

                      <span className="exam-student-code">
                        {mark.student_code}
                      </span>
                    </td>

                    <td>{mark.exam_name}</td>
                    <td>{mark.subject}</td>
                    <td>{mark.semester}</td>

                    <td>
                      {Number(mark.marks_obtained)} / {Number(mark.max_marks)}
                    </td>

                    <td>
                      <span className="exam-percentage">
                        {percentage.toFixed(2)}%
                      </span>
                    </td>

                    <td>
                      {String(mark.exam_date || "").slice(0, 10)}
                    </td>

                    <td>
                      <div className="exam-actions">

                        <button
                          type="button"
                          className="exam-edit-btn"
                          onClick={() => handleEdit(mark)}
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="exam-delete-btn"
                          onClick={() => handleDelete(mark.id)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

              {!loading && filteredMarks.length === 0 && (
                <tr>
                  <td colSpan="8" className="exam-empty">
                    {examMarks.length === 0
                      ? "No exam records yet. Add your first exam record above."
                      : "No records match your search."}
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="8" className="exam-empty">
                    Loading exam records...
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

    </section>
  );
}

export default ExamMarks;
