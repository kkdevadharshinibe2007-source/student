
import { useState } from "react";

function StudentTable({ students, onEdit, onDelete }) {
  // PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage, setStudentsPerPage] = useState(5);

  // CALCULATE TOTAL PAGES
  const totalPages = Math.ceil(
    students.length / studentsPerPage
  );

  // Keep the current page valid when search/filter results change
  const safePage = Math.max(
    1,
    Math.min(currentPage, Math.max(totalPages, 1))
  );

  // CALCULATE STUDENT INDEX
  const lastIndex = safePage * studentsPerPage;
  const firstIndex = lastIndex - studentsPerPage;

  // GET STUDENTS FOR CURRENT PAGE
  const currentStudents = students.slice(
    firstIndex,
    lastIndex
  );

  // CHANGE PAGE
  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // CHANGE PAGE SIZE
  const handlePageSizeChange = (e) => {
    setStudentsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div>

      {/* STUDENT TABLE */}
      <div className="table-wrapper">
        <table className="student-table">

          <thead>
            <tr>
              <th>STUDENT ID</th>
              <th>STUDENT</th>
              <th>EMAIL ADDRESS</th>
              <th>COURSE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {currentStudents.map((student) => {

              const studentName = student.name || "Unknown";

              const firstLetter =
                studentName.charAt(0).toUpperCase();

              const courseName =
                student.course?.courseName ||
                student.course?.name ||
                "N/A";

              return (
                <tr key={student.id}>

                  {/* STUDENT ID */}
                  <td>
                    <span className="student-id">
                      #{student.id}
                    </span>
                  </td>

                  {/* STUDENT NAME */}
                  <td>
                    <div className="student-name-cell">

                      <div className="student-avatar">
                        {firstLetter}
                      </div>

                      <strong>{studentName}</strong>

                    </div>
                  </td>

                  {/* EMAIL */}
                  <td>
                    {student.email || "N/A"}
                  </td>

                  {/* COURSE */}
                  <td>
                    <span className="course-badge">
                      {courseName}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td>
                    <div className="action-buttons">

                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => onDelete(student.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}

            {/* EMPTY STATE */}
            {students.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  <div>▤</div>

                  <strong>No student records found</strong>

                  <p>
                    Try another search or register a new student.
                  </p>
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      {students.length > 0 && (
        <div className="pagination-container">

          {/* PAGE SIZE */}
          <div className="pagination-size">
            <label>Rows per page:</label>

            <select
              value={studentsPerPage}
              onChange={handlePageSizeChange}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          {/* RECORD INFORMATION */}
          <div className="pagination-info">
            Showing {firstIndex + 1} to{" "}
            {Math.min(lastIndex, students.length)} of{" "}
            {students.length} students
          </div>

          {/* PAGE BUTTONS */}
          <div className="pagination-buttons">

            <button
              type="button"
              onClick={() => changePage(safePage - 1)}
              disabled={safePage === 1}
            >
              Previous
            </button>

            <span>
              Page {safePage} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() => changePage(safePage + 1)}
              disabled={safePage === totalPages}
            >
              Next
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default StudentTable;
