
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.entity.Course;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.repository.CourseRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public StudentController(StudentRepository studentRepository,
            CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    // 1. CREATE STUDENT
    @PostMapping
    public ResponseEntity<?> addStudent(@RequestBody StudentRequest request) {

        Course course = courseRepository.findById(request.getCourseId())
                .orElse(null);

        if (course == null) {
            return ResponseEntity.badRequest().body("Course not found");
        }

        Student student = new Student();
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(course);

        return ResponseEntity.ok(studentRepository.save(student));
    }

    // 2. GET ALL STUDENTS
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // 3. GET STUDENT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {

        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. UPDATE STUDENT
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(
            @PathVariable Long id,
            @RequestBody StudentRequest request) {

        Student student = studentRepository.findById(id)
                .orElse(null);

        if (student == null) {
            return ResponseEntity.notFound().build();
        }

        Course course = courseRepository.findById(request.getCourseId())
                .orElse(null);

        if (course == null) {
            return ResponseEntity.badRequest().body("Course not found");
        }

        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(course);

        return ResponseEntity.ok(studentRepository.save(student));
    }

    // 5. DELETE STUDENT
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {

        if (!studentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        studentRepository.deleteById(id);

        return ResponseEntity.ok("Student deleted successfully");
    }

    // REQUEST DTO
    public static class StudentRequest {

        private String name;
        private String email;
        private Long courseId;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public Long getCourseId() {
            return courseId;
        }

        public void setCourseId(Long courseId) {
            this.courseId = courseId;
        }
    }
}
