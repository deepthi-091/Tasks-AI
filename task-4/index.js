// Select elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Function to create a new to-do item
function createTodoItem(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.innerHTML = `<span>${text}</span><button class="delete-btn">×</button>`;
  return li;
}

// Add new task
addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if(text === '') return;

  const todoItem = createTodoItem(text);
  todoList.prepend(todoItem); // Add to top
  todoInput.value = '';
  todoInput.focus();
});

// Event delegation for toggle and delete
todoList.addEventListener('click', e => {
  const item = e.target.closest('.todo-item');
  if(!item) return;

  // Delete
  if(e.target.classList.contains('delete-btn')) {
    item.remove();
    return;
  }

  // Toggle complete
  item.classList.toggle('completed');
});