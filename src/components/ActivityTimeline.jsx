
import {
  UserPlus,
  UserPen,
  UserMinus,
  Clock,
  Activity,
} from "lucide-react";

import "./ActivityTimeline.css";

function ActivityTimeline({ activities = [] }) {
  const icons = {
    add: UserPlus,
    update: UserPen,
    delete: UserMinus,
  };

  if (activities.length === 0) {
    return (
      <section className="activity-panel">
        <div className="activity-heading">
          <Activity />
          <div>
            <h2>Recent Activity</h2>
            <p>Your latest student management activities</p>
          </div>
        </div>

        <div className="activity-empty">
          <Clock size={30} />
          <p>No recent activities yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="activity-panel">
      <div className="activity-heading">
        <Activity />
        <div>
          <h2>Recent Activity</h2>
          <p>Your latest student management activities</p>
        </div>

        <span className="activity-count">
          {activities.length} Activities
        </span>
      </div>

      <div className="activity-list">
        {activities.map((item) => {
          const Icon = icons[item.type] || Activity;

          return (
            <div className="activity-item" key={item.id}>
              <div className={`activity-icon ${item.type}`}>
                <Icon size={19} />
              </div>

              <div className="activity-content">
                <strong>{item.title}</strong>
                <p>{item.description}</p>

                <span>
                  <Clock size={12} />
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ActivityTimeline;