const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.onclick = () => {

  const value = taskInput.value.trim();

  if (!taskInput.checkValidity()) {
    taskInput.reportValidity();
    return;
  }

  if (value === '') {
    alert('Please enter a task');
    return;
  }

  const li = document.createElement('li');
  li.textContent = value;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete');

  deleteBtn.onclick = () => {
    li.remove();
  };

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
};

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});