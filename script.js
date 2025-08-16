const inputField = document.getElementById('todo');
const addButton = document.querySelector('.add-button');
const listItem = document.querySelector('.list-item');
const noItemTask = document.querySelector('.no-item.task-item');
const noItemCompleted = document.querySelector('.no-item.completed-item');
const noItemRemoved = document.querySelector('.no-item.removed-item');

const taskContainer = document.getElementById('task-container');
const completedList = document.getElementById('completed-list');
const removedList = document.getElementById('removed-list');

const updateNoItem = () => {
  if (taskContainer.children.length === 1) {
    noItemTask.style.display = 'block';
  } else {
    noItemTask.style.display = 'none';
  }

  if (completedList.children.length === 1) {
    noItemCompleted.style.display = 'block';
  } else {
    noItemCompleted.style.display = 'none';
  }

  if (removedList.children.length === 1) {
    noItemRemoved.style.display = 'block';
  } else {
    noItemRemoved.style.display = 'none';
  }
};

const updateNoItemCompletedContainer = () => {};

const updateNoItemRemovedContainer = () => {};

addButton.addEventListener('click', () => {
  if (inputField.value) {
    const task = inputField.value.trim();

    // Create the list item
    const listItem = document.createElement('li');
    listItem.className = 'list-item';

    // Create the span for the text
    const taskSpan = document.createElement('span');
    taskSpan.textContent = task;

    // Create the complete button
    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn btn-complete';
    completeBtn.textContent = 'complete';

    // Create the remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-remove';
    removeBtn.textContent = 'remove';

    // Add event listeners to the button
    completeBtn.addEventListener('click', () => {
      completeBtn.remove();
      removeBtn.remove();
      completedList.appendChild(listItem);
      updateNoItem();
    });

    removeBtn.addEventListener('click', () => {
      completeBtn.remove();
      removeBtn.remove();
      removedList.appendChild(listItem);
      updateNoItem();
    });

    // Append all new elements to the list item
    listItem.appendChild(taskSpan);
    listItem.appendChild(completeBtn);
    listItem.appendChild(removeBtn);

    // Append the list item to the main list container
    taskContainer.appendChild(listItem);

    // Clear the input field
    inputField.value = '';
    updateNoItem();

    if (taskContainer.children.length > 1) {
      noItem.style.display = 'none';
    } else {
      noItem.style.display = 'block';
    }
  } else {
    alert('Please enter a task!');
  }
});
