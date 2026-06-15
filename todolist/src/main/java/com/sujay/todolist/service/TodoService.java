package com.sujay.todolist.service;

import com.sujay.todolist.entity.Todo;
import com.sujay.todolist.repository.TodoRepository;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {
    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    public Todo getTodoById(Integer id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
    }

    public Todo createOrUpdate(Todo todo) {
        return todoRepository.save(todo); // no version checks
    }

    public void deleteTodo(Integer id) {
        todoRepository.deleteById(id);
    }
}
