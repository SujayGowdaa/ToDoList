const STATUS = Object.freeze({
  TODO: 'todo',
  COMPLETED: 'completed',
  REMOVED: 'removed',
});

class TodoApp {
  constructor() {
    this.todos = [];
    this.init();
  }

  init() {
    this.inputField = document.getElementById('todo');
    this.addButton = document.querySelector('.add-button');
    this.taskContainer = document.getElementById('task-container');
    this.completedList = document.getElementById('completed-list');
    this.removedList = document.getElementById('removed-list');

    const data = JSON.parse(localStorage.getItem('todos')) || [];
    this.todos = data;
    this.render();

    this.addButton.addEventListener('click', () => {
      const taskText = this.inputField.value.trim();

      if (taskText) {
        const newTodo = {
          id: Date.now(),
          task: taskText,
          status: STATUS.TODO,
        };
        this.todos.push(newTodo);
        this.render();
        this.inputField.value = '';
      } else {
        alert('Please enter a task.');
      }
    });
  }

  render() {
    this.taskContainer.innerHTML = '';
    this.completedList.innerHTML = '';
    this.removedList.innerHTML = '';

    this.todos.forEach((todo) => {
      const listItem = document.createElement('li');
      listItem.className = 'list-item';
      listItem.dataset.id = todo.id;

      const textSpan = document.createElement('span');
      textSpan.innerHTML = todo.task;

      const moveToTodo = document.createElement('button');
      moveToTodo.className = 'btn-move';
      moveToTodo.textContent = 'move to todo';

      moveToTodo.addEventListener('click', () => {
        todo.status = STATUS.TODO;
        this.render();
      });

      // Conditional rendering based on status
      if (todo.status === STATUS.TODO) {
        const completeBtn = document.createElement('button');
        completeBtn.className = 'btn btn-complete';
        completeBtn.innerHTML = 'complete';

        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-remove';
        removeBtn.innerHTML = 'remove';

        completeBtn.addEventListener('click', () => {
          todo.status = STATUS.COMPLETED;
          this.render();
        });

        removeBtn.addEventListener('click', () => {
          todo.status = STATUS.REMOVED;
          this.render();
        });

        listItem.appendChild(textSpan);
        listItem.appendChild(completeBtn);
        listItem.appendChild(removeBtn);
        this.taskContainer.appendChild(listItem);
      } else if (todo.status === STATUS.COMPLETED) {
        const moveToRemove = document.createElement('button');
        moveToRemove.textContent = 'move to remove';
        moveToRemove.className = 'btn-move';

        moveToRemove.addEventListener('click', () => {
          todo.status = STATUS.REMOVED;
          this.render();
        });

        listItem.appendChild(textSpan);
        listItem.appendChild(moveToTodo);
        listItem.appendChild(moveToRemove);
        this.completedList.appendChild(listItem);
      } else if (todo.status === STATUS.REMOVED) {
        const moveToComplete = document.createElement('button');
        moveToComplete.textContent = 'move to complete';
        moveToComplete.className = 'btn-move';

        moveToComplete.addEventListener('click', () => {
          todo.status = STATUS.COMPLETED;
          this.render();
        });

        listItem.appendChild(textSpan);
        listItem.appendChild(moveToTodo);
        listItem.appendChild(moveToComplete);
        this.removedList.appendChild(listItem);
      }
    });

    const todoTasks = this.todos.filter((todo) => todo.status === STATUS.TODO);
    if (todoTasks.length === 0) {
      const noItem = document.createElement('li');
      noItem.className = 'no-item task-item';
      noItem.textContent = 'no item';
      this.taskContainer.appendChild(noItem);
    }

    const completedTasks = this.todos.filter(
      (todo) => todo.status === STATUS.COMPLETED
    );
    if (completedTasks.length === 0) {
      const noItem = document.createElement('li');
      noItem.className = 'no-item completed-item';
      noItem.textContent = 'no item';
      this.completedList.appendChild(noItem);
    }

    const removedTasks = this.todos.filter(
      (todo) => todo.status === STATUS.REMOVED
    );
    if (removedTasks.length === 0) {
      const noItem = document.createElement('li');
      noItem.className = 'no-item removed-item';
      noItem.textContent = 'no item';
      this.removedList.appendChild(noItem);
    }

    this.saveToLocal(); // Save once at the end of the render cycle
  }

  saveToLocal() {
    const data = JSON.stringify(this.todos);
    localStorage.setItem('todos', data);
  }
}

const app = new TodoApp();
