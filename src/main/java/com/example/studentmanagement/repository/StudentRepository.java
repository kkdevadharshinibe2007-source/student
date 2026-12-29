
package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Check whether an email already exists
    boolean existsByEmailIgnoreCase(String email);

    // Check duplicate email while excluding the current student
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);
}
