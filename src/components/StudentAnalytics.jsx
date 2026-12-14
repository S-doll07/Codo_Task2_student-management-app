
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "./StudentAnalytics.css";

const COLORS = [
  "#48D9F0",
  "#53E5C0",
  "#B89AFF",
  "#FFCA78",
  "#FF7FA8",
  "#8EA7FF"
];

function StudentAnalytics({ students = [] }) {
  // Department-wise student distribution
  const departmentData = Object.values(
    students.reduce((acc, student) => {
      const department = student.department || "Not specified";

      if (!acc[department]) {
        acc[department] = { name: department, students: 0 };
      }

      acc[department].students += 1;
      return acc;
    }, {})
  );

  // Academic-year distribution
  const yearData = Object.values(
    students.reduce((acc, student) => {
      const year = student.year || "Not specified";

      if (!acc[year]) {
        acc[year] = { name: year, students: 0 };
      }

      acc[year].students += 1;
      return acc;
    }, {})
  );

  return (
    <section className="analytics-section">
      <div className="analytics-heading">
        <div>
          <span className="analytics-tag">DATA INSIGHTS</span>
          <h2>Student Analytics</h2>
          <p>Explore your student database visually.</p>
        </div>

        <span className="analytics-live">
          <span className="analytics-live-dot"></span>
          LIVE DATA
        </span>
      </div>

      <div className="analytics-grid">

        {/* Department Doughnut Chart */}
        <article className="analytics-card">
          <div className="chart-heading">
            <div>
              <h3>Department Distribution</h3>
              <p>Students across departments</p>
            </div>
            <span className="chart-symbol">◉</span>
          </div>

          {departmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={departmentData}
                  dataKey="students"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                  cornerRadius={5}
                >
                  {departmentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: "#101C32",
                    border: "1px solid #48D9F0",
                    borderRadius: "10px",
                    color: "#FFFFFF"
                  }}
                />

                <Legend
                  verticalAlign="bottom"
                  wrapperStyle={{ color: "#CBD5E1", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <span>◉</span>
              <p>No department data available</p>
              <small>Add students to view analytics.</small>
            </div>
          )}
        </article>

        {/* Academic Year Bar Chart */}
        <article className="analytics-card">
          <div className="chart-heading">
            <div>
              <h3>Academic Year Distribution</h3>
              <p>Students by academic year</p>
            </div>
            <span className="chart-symbol">▥</span>
          </div>

          {yearData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={yearData}
                margin={{ top: 15, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid
                  stroke="#263750"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="name"
                  stroke="#AAB8CC"
                  tick={{ fill: "#CBD5E1", fontSize: 12 }}
                />

                <YAxis
                  allowDecimals={false}
                  stroke="#AAB8CC"
                  tick={{ fill: "#CBD5E1", fontSize: 12 }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#101C32",
                    border: "1px solid #53E5C0",
                    borderRadius: "10px",
                    color: "#FFFFFF"
                  }}
                />

                <Bar
                  dataKey="students"
                  name="Students"
                  fill="#53E5C0"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <span>▥</span>
              <p>No academic-year data available</p>
              <small>Add students to view analytics.</small>
            </div>
          )}
        </article>

      </div>
    </section>
  );
}

export default StudentAnalytics;
