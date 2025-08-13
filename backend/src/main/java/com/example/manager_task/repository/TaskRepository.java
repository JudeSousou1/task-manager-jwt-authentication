package com.example.manager_task.repository;

import com.example.manager_task.model.Task;
import com.example.manager_task.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Integer> {

    Optional<Task> findByTitle(String title);
}
