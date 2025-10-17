import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, ListGroup } from "react-bootstrap";

function App() {
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem("todos")) || []);
  const [task, setTask] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <h1 className="text-center mb-4">Todo List</h1>
          <Form className="d-flex mb-3" onSubmit={(e) => e.preventDefault()}>
            <Form.Control
              type="text"
              placeholder="Add a task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <Button variant="primary" className="ms-2" onClick={addTodo}>Add</Button>
          </Form>
          <ListGroup>
            {todos.map(todo => (
              <ListGroup.Item
                key={todo.id}
                variant={todo.completed ? "success" : ""}
                className="d-flex justify-content-between align-items-center"
              >
                <div>
                  <Form.Check
                    type="checkbox"
                    label={todo.text}
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                </div>
                <Button variant="danger" size="sm" onClick={() => deleteTodo(todo.id)}>X</Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
