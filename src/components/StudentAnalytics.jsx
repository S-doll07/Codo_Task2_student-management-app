
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "./StudentAnalytics.css";


const COLORS = [
  "#8AF0C3",
  "#C8B5FF",
  "#F5D18D",
  "#91C9FF",
  "#F29BCB",
  "#A1E6DB"
];

const TOOLTIP_STYLE = {
  background: "#172A30",
  border: "1px solid rgba(138, 240, 195, 0.5)",
  borderRadius: "12px",
  color: "#FFFFFF"
};
const AXIS_TICK = {
  fill: "#D9BDCE",
  fontSize: 11
};

function StudentAnalytics({ students = [] }) {

  // Department-wise student distribution
  const departmentData = Object.values(
    students.reduce((acc, student) => {
      const department = student.department || "Not specified";

      if (!acc[department]) {
        acc[department] = {
          name: department,
          students: 0
        };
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
        acc[year] = {
          name: year,
          students: 0
        };
      }

      acc[year].students += 1;
      return acc;
    }, {})
  );

  // Monthly student registration trends
  const monthlyData = Object.values(
    students.reduce((acc, student) => {
      if (!student.createdAt) return acc;

      const date = new Date(
        String(student.createdAt).replace(" ", "T")
      );

      if (isNaN(date.getTime())) return acc;

      const month = date.toLocaleString("en-US", {
        month: "short",
        year: "numeric"
      });

      if (!acc[month]) {
        acc[month] = {
          name: month,
          students: 0,
          sortDate: new Date(
            date.getFullYear(),
            date.getMonth(),
            1
          ).getTime()
        };
      }

      acc[month].students += 1;

      return acc;
    }, {})
  ).sort((a, b) => a.sortDate - b.sortDate);

  return (
    <section className="analytics-section">

      {/* Analytics Heading */}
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
                      stroke="transparent"
                    />
                  ))}
                </Pie>

                <Tooltip contentStyle={TOOLTIP_STYLE} />

                <Legend
                  verticalAlign="bottom"
                  wrapperStyle={{
                    color: "#E8D2DF",
                    fontSize: "11px",
                    paddingTop: "10px"
                  }}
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
                margin={{
                  top: 15,
                  right: 10,
                  left: -15,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  stroke="rgba(255, 180, 210, 0.12)"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="name"
                  tick={AXIS_TICK}
                  axisLine={{ stroke: "#72566D" }}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={AXIS_TICK}
                  axisLine={{ stroke: "#72566D" }}
                  tickLine={false}
                />

                <Tooltip contentStyle={TOOLTIP_STYLE} />

                <Bar
                  dataKey="students"
                  name="Students"
                  fill="#64E6AE"
                  radius={[9, 9, 0, 0]}
                  maxBarSize={65}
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

        {/* Monthly Registration Trends */}
        <article className="analytics-card">
          <div className="chart-heading">
            <div>
              <h3>Monthly Registration Trends</h3>
              <p>Student registrations over time</p>
            </div>

            <span className="chart-symbol">↗</span>
          </div>

          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart
                data={monthlyData}
                margin={{
                  top: 15,
                  right: 20,
                  left: -15,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  stroke="rgba(255, 180, 210, 0.12)"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="name"
                  tick={AXIS_TICK}
                  axisLine={{ stroke: "#72566D" }}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={AXIS_TICK}
                  axisLine={{ stroke: "#72566D" }}
                  tickLine={false}
                />

                <Tooltip contentStyle={TOOLTIP_STYLE} />

                <Legend
                  wrapperStyle={{
                    color: "#E8D2DF",
                    fontSize: "11px"
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="students"
                  name="Registered Students"
                  stroke="#FF82B1"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#64E6AE",
                    stroke: "#28152B",
                    strokeWidth: 2
                  }}
                  activeDot={{
                    r: 8,
                    fill: "#FFB6D1",
                    stroke: "#FFFFFF",
                    strokeWidth: 2
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <span>↗</span>
              <p>No registration history available</p>
              <small>Registration trends will appear here.</small>
            </div>
          )}
        </article>

      </div>
    </section>
  );
}

export default StudentAnalytics;