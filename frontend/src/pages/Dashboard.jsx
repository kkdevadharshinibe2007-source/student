
import StatCard from "../components/StatCard";
import CourseChart from "../components/CourseChart";

function Dashboard({
  students,
  courses,
  studentName,
  setStudentName,
  studentEmail,
  setStudentEmail,
  courseId,
  setCourseId,
  editId,
  loading,
  handleSubmitStudent,
  cancelEdit,
}) {
  // Total students
  const totalStudents = students.length;

  // Total courses
  const totalCourses = courses.length;

  // Average students per course
  const averageStudents =
    totalCourses > 0
      ? (totalStudents / totalCourses).toFixed(1)
      : "0";

  // Latest 5 student registrations
  const recentStudents = [...students]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  return (
    <>
      {/* WELCOME SECTION */}
      <div className="welcome-section">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h2>Good day, Administrator 👋</h2>
          <p>
            Here is what's happening with your student records.
          </p>
        </div>

        <div className="date-chip">
          ▣ &nbsp; Academic Management
        </div>
      </div>

      {/* STATISTICS */}
      <div className="stats-grid">
        <StatCard
          icon="♙"
          title="Total Students"
          value={totalStudents}
          description="Registered students"
          iconColor="blue-icon"
        />

        <StatCard
          icon="▤"
          title="Total Courses"
          value={totalCourses}
          description="Available courses"
          iconColor="purple-icon"
        />

        <StatCard
          icon="✓"
          title="Average Enrollment"
          value={averageStudents}
          description="Students per course"
          iconColor="green-icon"
        />
      </div>

      {/* COURSE-WISE ENROLLMENT */}
      <section className="content-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">
              ACADEMIC OVERVIEW
            </span>
            <h2>Course-wise Enrollment</h2>
            <p>
              View the number of students registered in each course.
            </p>
          </div>
        </div>

        {courses.length === 0 ? (
          <p className="empty-state">
            No courses available.
          </p>
        ) : (
          <div className="course-list">
            {courses.map((course) => {
              const enrollmentCount = students.filter(
                (student) =>
                  Number(student.course?.id) === Number(course.id)
              ).length;

              return (
                <div className="stat-card" key={course.id}>
                  <div>
                    <p>Course ID: {course.id}</p>
                    <h3>
                      {course.courseName || course.name}
                    </h3>
                    <p>
                      Enrolled Students: {enrollmentCount}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* COURSE CHART */}
      <CourseChart
        courses={courses}
        students={students}
      />

      {/* RECENT STUDENT REGISTRATIONS */}
      <section className="content-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">
              LATEST ACTIVITY
            </span>
            <h2>Recent Student Registrations</h2>
            <p>
              Latest five student records.
            </p>
          </div>
        </div>

        {recentStudents.length === 0 ? (
          <p className="empty-state">
            No student registrations available.
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>STUDENT ID</th>
                  <th>STUDENT NAME</th>
                  <th>EMAIL ADDRESS</th>
                  <th>COURSE</th>
                </tr>
              </thead>

              <tbody>
                {recentStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <span className="student-id">
                        #{student.id}
                      </span>
                    </td>

                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar">
                          {(student.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <strong>
                          {student.name || "Unknown"}
                        </strong>
                      </div>
                    </td>

                    <td>
                      {student.email || "N/A"}
                    </td>

                    <td>
                      <span className="course-badge">
                        {student.course?.courseName ||
                          student.course?.name ||
                          "N/A"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* STUDENT FORM */}
      <section className="content-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">
              STUDENT INFORMATION
            </span>

            <h2>
              {editId === null
                ? "Register a student"
                : "Update student details"}
            </h2>

            <p>
              Enter the details below to manage a student record.
            </p>
          </div>

          <div className="form-heading-icon">＋</div>
        </div>

        <form onSubmit={handleSubmitStudent}>
          <div className="form-grid">
            <div className="form-field">
              <label>Student name</label>

              <input
                type="text"
                placeholder="e.g. Arun Kumar"
                value={studentName}
                onChange={(e) =>
                  setStudentName(e.target.value)
                }
                required
              />
            </div>

            <div className="form-field">
              <label>Email address</label>

              <input
                type="email"
                placeholder="e.g. arun@gmail.com"
                value={studentEmail}
                onChange={(e) =>
                  setStudentEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="form-field">
              <label>Course ID</label>

              <input
                type="number"
                placeholder="Enter existing course ID"
                value={courseId}
                onChange={(e) =>
                  setCourseId(e.target.value)
                }
                min="1"
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : editId === null
                ? "+ Add Student"
                : "✓ Save Changes"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="secondary-button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    </>
  );
}

export default Dashboard;
