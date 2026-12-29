
import { useState, useEffect } from "react";
import StudentTable from "../components/StudentTable";

function Students({
  students,
  courses,
  search,
  setSearch,
  handleEdit,
  handleDelete,
}) {
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  // Search and course filter
  const filteredStudents = students.filter((student) => {
    const value = search.toLowerCase();

    const matchesSearch =
      student.name?.toLowerCase().includes(value) ||
      student.email?.toLowerCase().includes(value) ||
      String(student.id).includes(value);

    const matchesCourse =
      selectedCourse === "all" ||
      String(student.course?.id) === selectedCourse;

    return matchesSearch && matchesCourse;
  });

  // Calculate pagination
  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  // Reset page when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCourse]);

  // Previous page
  const previousPage = () => {
    setCurrentPage((page) => Math.max(page - 1, 1));
  };

  // Next page
  const nextPage = () => {
    setCurrentPage((page) =>
      Math.min(page + 1, totalPages)
    );
  };

  return (
    <section className="content-card records-card">

      {/* PAGE HEADING */}
      <div className="records-heading">
        <div>
          <span className="eyebrow">
            DATABASE OVERVIEW
          </span>

          <h2>Student Records</h2>

          <p>
            View, search and manage registered students.
          </p>
        </div>

        {/* SEARCH */}
        <div className="search-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* COURSE FILTER */}
      <div className="form-field">
        <label>Filter by Course</label>

        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="all">All Courses</option>

          {courses.map((course) => (
            <option
              key={course.id}
              value={String(course.id)}
            >
              {course.courseName || course.name}
            </option>
          ))}
        </select>
      </div>

      {/* STUDENT TABLE */}
      <StudentTable
        students={currentStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* TABLE FOOTER */}
      <div className="table-footer">
        Showing {filteredStudents.length === 0 ? 0 : startIndex + 1}
        {" "}to{" "}
        {Math.min(startIndex + studentsPerPage, filteredStudents.length)}
        {" "}of {filteredStudents.length} filtered students
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">

          <button
            type="button"
            onClick={previousPage}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (
            <button
              type="button"
              key={page}
              className={
                currentPage === page ? "active-page" : ""
              }
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

    </section>
  );
}

export default Students;
