const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function () {
    const taskText = taskInput.value.trim(); // Fixed: 'train()' -> 'trim()'

    if (taskText === '') {
        alert("Please enter a task");
        return;
    }

    // Create a new list item
    const taskItem = document.createElement('li');
    taskItem.innerHTML = `${taskText} <button class="deleteTask">❌</button>`; // Fixed template literal

    // Append to task list
    taskList.appendChild(taskItem); // Fixed: 'appendchild' -> 'appendChild'

    // Clear input
    taskInput.value = '';

    // Toggle completed state on click
    taskItem.addEventListener('click', function (e) {
        // Prevent toggle if delete button was clicked
        if (e.target.classList.contains('deleteTask')) return;
        taskItem.classList.toggle('completed');
    });

    // Handle delete button
    const deleteBtn = taskItem.querySelector('.deleteTask'); // Fixed: 'querySelectionor' -> 'querySelector' and added '.' for class
    deleteBtn.addEventListener('click', function () {
        taskItem.remove(); // Fixed: 'taskitem' -> 'taskItem'
    });
});
