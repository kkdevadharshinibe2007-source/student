
import api from "./axiosConfig";

// GET ALL COURSES
export const getCourses = async () => {
  const response = await api.get("/courses");
  return response.data;
};

// ADD NEW COURSE
export const addCourse = async (courseName) => {
  const response = await api.post("/courses", {
    courseName: courseName,
  });
  return response.data;
};

// UPDATE COURSE
export const updateCourse = async (id, courseName) => {
  const response = await api.put(`/courses/${id}`, {
    courseName: courseName,
  });
  return response.data;
};

// DELETE COURSE
export const deleteCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);
  return response.data;
};
