package com.example.student;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    List<Student> findAllByOrderByCreatedAtDesc();

    // Search by name or department, newest first
    List<Student> findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrderByCreatedAtDesc(
            String name, String department);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);
}
