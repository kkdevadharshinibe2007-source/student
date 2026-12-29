
import { useEffect, useState } from "react";

import { loginUser } from "./api/authApi";

import {
  getStudents,
  addStudent,
  deleteStudent,
  updateStudent,
} from "./api/studentApi";

import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "./api/courseApi";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";

function App() {
  // LOGIN STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  // STUDENT STATES
  const [students, setStudents] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [courseId, setCourseId] = useState("");
  const [editId, setEditId] = useState(null);

  // COURSE STATES
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");

  // PAGE STATES
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  // MESSAGE STATES
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const data = await loginUser(email, password);

      const jwtToken =
        data.token || data.jwt || data.accessToken;

      if (!jwtToken) {
        setError("JWT token not found in login response.");
        return;
      }

      localStorage.setItem("token", jwtToken);
      setToken(jwtToken);
      setMessage("Welcome! Login successful.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load students."
      );
    }
  };

  // FETCH COURSES
  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load courses."
      );
    }
  };

  // LOAD DATA AFTER LOGIN
  useEffect(() => {
    if (token) {
      fetchStudents();
      fetchCourses();
    }
  }, [token]);

  // STUDENT VALIDATION
  const validateStudent = () => {
    const name = studentName.trim();
    const studentMail = studentEmail.trim().toLowerCase();
    const selectedCourseId = Number(courseId);

    if (name.length < 3) {
      setError("Student name must contain at least 3 characters.");
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(studentMail)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!courseId || !Number.isInteger(selectedCourseId) ||
        selectedCourseId <= 0) {
      setError("Please enter a valid course ID.");
      return false;
    }

    const courseExists = courses.some(
      (course) => Number(course.id) === selectedCourseId
    );

    if (!courseExists) {
      setError("This course ID does not exist. Please select an existing course.");
      return false;
    }

    const duplicateEmail = students.some(
      (student) =>
        student.email?.toLowerCase() === studentMail &&
        student.id !== editId
    );

    if (duplicateEmail) {
      setError("This email address is already registered.");
      return false;
    }

    return true;
  };

  // ADD OR UPDATE STUDENT
  const handleSubmitStudent = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!validateStudent()) {
      return;
    }

    const student = {
      name: studentName.trim(),
      email: studentEmail.trim(),
      courseId: Number(courseId),
    };

    try {
      setLoading(true);

      if (editId === null) {
        await addStudent(student);
        setMessage("Student added successfully!");
      } else {
        await updateStudent(editId, student);
        setMessage("Student updated successfully!");
      }

      setStudentName("");
      setStudentEmail("");
      setCourseId("");
      setEditId(null);

      await fetchStudents();
      await fetchCourses();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save student. Check ADMIN role and Course ID."
      );
    } finally {
      setLoading(false);
    }
  };

  // EDIT STUDENT
  const handleEdit = (student) => {
    setEditId(student.id);
    setStudentName(student.name || "");
    setStudentEmail(student.email || "");
    setCourseId(student.course?.id?.toString() || "");

    setActivePage("Dashboard");
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // CANCEL STUDENT EDIT
  const cancelEdit = () => {
    setEditId(null);
    setStudentName("");
    setStudentEmail("");
    setCourseId("");
    setError("");
    setMessage("");
  };

  // DELETE STUDENT
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this student?"
      )
    ) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await deleteStudent(id);

      await fetchStudents();
      await fetchCourses();

      setMessage("Student deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete student. Check ADMIN role."
      );
    }
  };

  // ADD COURSE
  const handleSubmitCourse = async (e) => {
    e.preventDefault();

    if (!courseName.trim()) {
      setError("Please enter a course name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await addCourse(courseName.trim());

      setCourseName("");
      await fetchCourses();

      setMessage("Course added successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add course. Check ADMIN permission."
      );
    } finally {
      setLoading(false);
    }
  };

  // EDIT / UPDATE COURSE
  const handleUpdateCourse = async (id, name) => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      await updateCourse(id, name);

      await fetchCourses();

      setMessage("Course updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update course. Check ADMIN permission."
      );

      throw err;
    } finally {
      setLoading(false);
    }
  };

  // DELETE COURSE
  const handleDeleteCourse = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this course?"
      )
    ) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await deleteCourse(id);

      await fetchCourses();

      setMessage("Course deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete course. It may be assigned to students."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");

    setToken(null);
    setStudents([]);
    setCourses([]);

    setEmail("");
    setPassword("");
    setStudentName("");
    setStudentEmail("");
    setCourseId("");
    setCourseName("");
    setEditId(null);

    setMessage("");
    setError("");

    setSearch("");
    setActivePage("Dashboard");
  };

  // LOGIN PAGE
  if (!token) {
    return (
      <Login
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleLogin={handleLogin}
        error={error}
        loading={loading}
      />
    );
  }

  // MAIN APPLICATION
  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <Navbar activePage={activePage} />

        <section className="dashboard-content">

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {activePage === "Dashboard" && (
            <Dashboard
              students={students}
              courses={courses}
              studentName={studentName}
              setStudentName={setStudentName}
              studentEmail={studentEmail}
              setStudentEmail={setStudentEmail}
              courseId={courseId}
              setCourseId={setCourseId}
              editId={editId}
              loading={loading}
              handleSubmitStudent={handleSubmitStudent}
              cancelEdit={cancelEdit}
            />
          )}

          {activePage === "Students" && (
            <Students
              students={students}
              courses={courses}
              search={search}
              setSearch={setSearch}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          )}

          {activePage === "Courses" && (
            <Courses
              courses={courses}
              students={students}
              courseName={courseName}
              setCourseName={setCourseName}
              handleSubmitCourse={handleSubmitCourse}
              handleUpdateCourse={handleUpdateCourse}
              handleDeleteCourse={handleDeleteCourse}
              loading={loading}
            />
          )}

          <footer className="page-footer">
            StudentHub Management System · Built with React and Spring Boot
          </footer>

        </section>
      </main>
    </div>
  );
}

export default App;
