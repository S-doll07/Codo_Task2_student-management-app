
import {
  X,
  UserRound,
  IdCard,
  Mail,
  Phone,
  Building2,
  GraduationCap,
} from "lucide-react";

import "./StudentProfileModal.css";

function StudentProfileModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div
        className="profile-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="profile-close"
          onClick={onClose}
          type="button"
          aria-label="Close profile"
        >
          <X size={22} />
        </button>

        <div className="profile-header">
          <div className="profile-avatar">
            <UserRound size={38} />
          </div>

          <p className="profile-eyebrow">STUDENT PROFILE</p>
          <h2>{student.name}</h2>
          <span className="profile-id">
            {student.studentId}
          </span>
        </div>

        <div className="profile-details">
          <div className="profile-detail">
            <IdCard />
            <div>
              <span>Student ID</span>
              <strong>{student.studentId || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Mail />
            <div>
              <span>Email Address</span>
              <strong>{student.email || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Phone />
            <div>
              <span>Phone Number</span>
              <strong>{student.phone || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Building2 />
            <div>
              <span>Department</span>
              <strong>{student.department || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <GraduationCap />
            <div>
              <span>Academic Year</span>
              <strong>{student.year || "Not available"}</strong>
            </div>
          </div>
        </div>

        <button
          className="profile-done-btn"
          onClick={onClose}
          type="button"
        >
          Close Profile
        </button>
      </div>
    </div>
  );
}

export default StudentProfileModal;
