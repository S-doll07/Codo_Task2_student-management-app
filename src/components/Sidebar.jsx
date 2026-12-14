
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  UserPlus,
  Users,
  Activity,
  X,
  CalendarDays,
  GraduationCap
} from "lucide-react";

import "./Sidebar.css";

function Sidebar({ activeSection, onNavigate, isOpen, onClose }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
    { id: "register", label: "Register Student", icon: UserPlus },
    { id: "students", label: "Students", icon: Users },
    { id: "exam-marks", label: "Exam Marks", icon: GraduationCap },
    { id: "activity", label: "Recent Activity", icon: Activity },
    { id: "attendance", label: "Attendance", icon: CalendarDays },
  ];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-heading">
          <div className="sidebar-brand">
            <span className="brand-icon">✦</span>
            <span>StudentHub</span>
          </div>

          <button
            className="sidebar-close"
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-link ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          StudentHub Online
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
