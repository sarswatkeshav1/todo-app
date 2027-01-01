const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load saved tasks when page opens
document.addEventListener('DOMContentLoaded', loadTasks);

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  createTaskElement(taskText, false);
  saveTasks();
  taskInput.value = '';
}

function createTaskElement(text, isCompleted) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  if (isCompleted) span.classList.add('completed');

   span.tabIndex = 0;
  span.setAttribute('role', 'button');
  span.setAttribute('aria-pressed', isCompleted);

  function toggleTask() {
    const done = span.classList.toggle('completed');
    span.setAttribute('aria-pressed', done);
    saveTasks();
  }

  span.addEventListener('click', toggleTask);
  span.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTask();
    }
  });
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', function() {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.querySelector('span').textContent,
      completed: li.querySelector('span').classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = [];
  try {
    const saved = JSON.parse(localStorage.getItem('tasks'));
    if (Array.isArray(saved)) tasks = saved;
  } catch {
    console.warn('Saved tasks could not be read.');
  }
  tasks.forEach(task => createTaskElement(task.text, task.completed));
}
