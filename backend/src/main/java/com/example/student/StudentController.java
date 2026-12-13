package com.example.student;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    // GET /api/students            -> all students, newest first
    // GET /api/students?search=cse -> filter by name or department
    @GetMapping
    public List<Student> getAll(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) {
            return repository.findAllByOrderByCreatedAtDesc();
        }
        String q = search.trim();
        return repository.findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrderByCreatedAtDesc(q, q);
    }

    // GET /api/students/5
    @GetMapping("/{id}")
    public Student getOne(@PathVariable Long id) {
        return findOrThrow(id);
    }

    // POST /api/students  body: {"name":"Kishore","email":"k@x.com","department":"CSE","year":3}
    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody Student request) {
        String email = request.getEmail().trim();
        if (repository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        }
        Student student = new Student();
        copyFields(request, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(student));
    }

    // PUT /api/students/5
    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student request) {
        Student student = findOrThrow(id);
        String email = request.getEmail().trim();
        if (repository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        }
        copyFields(request, student);
        return repository.save(student);
    }

    // DELETE /api/students/5
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.delete(findOrThrow(id));
        return ResponseEntity.noContent().build();
    }

    private Student findOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    }

    private void copyFields(Student from, Student to) {
        to.setName(from.getName().trim());
        to.setEmail(from.getEmail().trim());
        to.setDepartment(from.getDepartment().trim());
        to.setYear(from.getYear());
    }
}
