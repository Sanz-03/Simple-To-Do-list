document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        // Create list item
        const li = document.createElement('li');
        
        // Create task text span
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        
        // Create delete button
        const deleteBtn = document.createElement('span');
        deleteBtn.textContent = '✖';
        deleteBtn.className = 'delete-btn';

        // Add elements to the list item
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);
        
        // Add the new task to the list
        taskList.appendChild(li);

        // Clear the input field
        taskInput.value = '';
    }

    // Event listener for the "Add" button
    addTaskBtn.addEventListener('click', addTask);

    // Event listener to add task on "Enter" key press
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Event listener for the task list (for completing and deleting tasks)
    taskList.addEventListener('click', (event) => {
        // Check if a delete button was clicked
        if (event.target.classList.contains('delete-btn')) {
            const li = event.target.parentElement;
            taskList.removeChild(li);
        } 
        // Otherwise, toggle the 'completed' class on the list item
        else if (event.target.tagName === 'LI' || event.target.tagName === 'SPAN') {
            const li = event.target.closest('li');
            li.classList.toggle('completed');
        }
    });
});
