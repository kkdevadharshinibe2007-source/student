
import { useState } from "react";

function Courses({
  courses,
  students,
  courseName,
  setCourseName,
  handleSubmitCourse,
  handleDeleteCourse,
  handleUpdateCourse,
  loading,
}) {
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // Start editing
  const startEdit = (course) => {
    setEditId(course.id);
    setEditName(course.courseName || course.name || "");
  };

  // Save updated course
  const saveEdit = async (id) => {
    if (!editName.trim()) {
      alert("Please enter a course name");
      return;
    }

    try {
      await handleUpdateCourse(id, editName.trim());

      setEditId(null);
      setEditName("");
    } catch (error) {
      console.error("Course update failed:", error);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  return (
    <div>
      {/* Page Heading */}
      <div className="welcome-section">
        <h1>Course Management</h1>
        <p>Manage your courses and student enrollments.</p>
      </div>

      {/* Add Course */}
      <div className="content-card">
        <div className="card-heading">
          <div>
            <p className="eyebrow">COURSES</p>
            <h2>Add New Course</h2>
          </div>
        </div>

        <form onSubmit={handleSubmitCourse}>
          <div className="form-grid">
            <div className="form-field">
              <label>Course Name</label>

              <input
                type="text"
                placeholder="Enter course name"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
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
              {loading ? "Adding..." : "Add Course"}
            </button>
          </div>
        </form>
      </div>

      {/* Course List */}
      <div className="content-card">
        <div className="card-heading">
          <div>
            <p className="eyebrow">MANAGEMENT</p>
            <h2>All Courses ({courses.length})</h2>
          </div>
        </div>

        {courses.length === 0 ? (
          <p className="empty-state">
            No courses available.
          </p>
        ) : (
          <div className="course-list">
            {courses.map((course) => {

              // Count students enrolled in this course
              const enrollmentCount = students.filter(
                (student) =>
                  Number(student.course?.id) === Number(course.id)
              ).length;

              return (
                <div className="stat-card" key={course.id}>
                  <div>
                    <p>Course ID: {course.id}</p>

                    {/* Edit Course Name */}
                    {editId === course.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) =>
                          setEditName(e.target.value)
                        }
                      />
                    ) : (
                      <h3>
                        {course.courseName || course.name}
                      </h3>
                    )}

                    {/* Student Enrollment Count */}
                    <p>Students: {enrollmentCount}</p>
                  </div>

                  <div className="course-actions">

                    {editId === course.id ? (
                      <>
                        {/* Save Button */}
                        <button
                          type="button"
                          className="primary-button"
                          onClick={() => saveEdit(course.id)}
                          disabled={loading}
                        >
                          Save
                        </button>

                        {/* Cancel Button */}
                        <button
                          type="button"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        {/* Edit Button */}
                        <button
                          type="button"
                          onClick={() => startEdit(course)}
                        >
                          Edit
                        </button>

                        {/* Delete Protection */}
                        {enrollmentCount === 0 ? (
                          <button
                            type="button"
                            className="delete-button"
                            onClick={() =>
                              handleDeleteCourse(course.id)
                            }
                            disabled={loading}
                          >
                            Delete
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title="Cannot delete a course with enrolled students"
                          >
                            Has Students
                          </button>
                        )}
                      </>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
