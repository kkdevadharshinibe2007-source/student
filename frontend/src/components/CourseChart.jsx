
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function CourseChart({ courses, students }) {
  const courseNames = courses.map(
    (course) => course.courseName || course.name
  );

  const enrollmentCounts = courses.map((course) =>
    students.filter(
      (student) =>
        Number(student.course?.id) === Number(course.id)
    ).length
  );

  const chartData = {
    labels: courseNames,
    datasets: [
      {
        label: "Number of Students",
        data: enrollmentCounts,
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgba(37, 99, 235, 1)",
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Student Enrollment by Course",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
      },
    },
  };

  return (
    <section className="content-card">
      <div className="card-heading">
        <div>
          <span className="eyebrow">ANALYTICS</span>
          <h2>Course Enrollment Chart</h2>
          <p>Compare student enrollment across courses.</p>
        </div>
      </div>

      {courses.length === 0 ? (
        <p className="empty-state">
          Add courses to display the enrollment chart.
        </p>
      ) : (
        <div style={{ height: "320px", width: "100%" }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </section>
  );
}

export default CourseChart;
