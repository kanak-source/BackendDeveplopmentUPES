# Experiment 7 & 8 — ES6 To-Do Application

This experiment demonstrates modern JavaScript ES6 concepts through the development of an interactive To-Do List application.

The application allows users to add tasks, mark tasks as completed or pending, and delete tasks dynamically without reloading the webpage.

## Student Details

**Name:** Kanak Shree  
**SAP ID:** 590019239  
**Course:** Backend Development  
**University:** UPES

## Aim

To understand and implement modern JavaScript ES6 features such as classes, arrow functions, destructuring, spread operators, array methods, DOM manipulation, and event handling through a To-Do application.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- ES6
- DOM Manipulation

## Features

- Add a new task
- Add task using the Enter key
- Display tasks dynamically
- Mark tasks as completed
- Mark completed tasks as pending
- Delete tasks
- Dynamic DOM updates
- Event delegation

## Project Structure

```text
Experiment_7&8/
├── index.html
├── app.js
└── README.md
```

## ES6 Concepts Used

### 1. ES6 Class

A `Task` class is used to create task objects.

```javascript
class Task {
    constructor(title) {
        this.id = Date.now();
        this.title = title;
        this.completed = false;
    }
}
```

Each task contains:

- Unique ID
- Task title
- Completion status

### 2. Arrow Functions

Arrow functions are used throughout the application.

```javascript
const addTask = () => {
    // Add task logic
};
```

### 3. Spread Operator

The spread operator creates a new array while adding a task.

```javascript
tasks = [...tasks, new Task(title)];
```

It is also used while updating a task object:

```javascript
{ ...t, completed: !t.completed }
```

### 4. Destructuring

Object destructuring is used while iterating through tasks.

```javascript
tasks.forEach(({ id, title, completed }) => {
    // Render task
});
```

### 5. Array `filter()`

The `filter()` method is used to delete a task.

```javascript
tasks = tasks.filter(t => t.id !== id);
```

### 6. Array `map()`

The `map()` method updates the completion status of a task.

```javascript
tasks = tasks.map(t =>
    t.id === id
        ? { ...t, completed: !t.completed }
        : t
);
```

## Application Working

The application starts with an empty task array.

```javascript
let tasks = [];
```

When the user enters a task and clicks **Add**, a new `Task` object is created and added to the array.

The `renderTasks()` function then updates the webpage and displays all tasks.

Clicking a task changes its completed/pending status.

Clicking the **Delete** button removes the corresponding task.

## Event Handling

The Add button uses a click event:

```javascript
addBtn.addEventListener("click", addTask);
```

The application also allows a task to be added by pressing Enter:

```javascript
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});
```

## Event Delegation

Instead of adding separate event listeners to every task, the application attaches one listener to the task list.

```javascript
list.addEventListener("click", (event) => {
    // Handle task update or deletion
});
```

This listener determines whether the user clicked a task or its Delete button.

## Application Flow

```text
User enters task
       ↓
Click Add / Press Enter
       ↓
Create Task object
       ↓
Add task to array
       ↓
renderTasks()
       ↓
Display task in browser
       ↓
User clicks task
   ↙           ↘
Toggle        Delete
status         task
   ↘           ↙
Update task array
       ↓
renderTasks()
```

## How to Run

1. Open the `Experiment_7&8` folder in VS Code.
2. Open `index.html` directly in a browser or using the Live Server extension.
3. Enter a task in the input field.
4. Click **Add** or press Enter.
5. Click a task to mark it completed or pending.
6. Click **Delete** to remove the task.

## Live Demo

This experiment uses HTML, CSS, and JavaScript only, so it can run directly through GitHub Pages.

🚀 [Open Live Experiment](https://kanak-source.github.io/BackendDevelopmentUPES/lab/Experiment_7%268/)

## Learning Outcomes

Through this experiment, I learned:

- ES6 classes and constructors
- Arrow functions
- Object destructuring
- Spread operator
- Array `map()`
- Array `filter()`
- DOM manipulation
- Event listeners
- Event delegation
- Dynamic UI rendering
- Managing application state using JavaScript arrays

## Conclusion

Experiment 7 & 8 demonstrates the use of modern JavaScript ES6 concepts by implementing an interactive To-Do List application. It combines classes, array operations, DOM manipulation, event handling, and modern JavaScript syntax in a practical application.

## Navigation

⬅️ [Back to Lab Experiments](../README.md)

🏠 [Back to Main Repository](../../README.md)

## Submitted By

**Kanak Shree**  
**SAP ID:** 590019239  
**Course:** Backend Development  
**University:** UPES