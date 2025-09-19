document.addEventListener('DOMContentLoaded', () => {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskInput = document.getElementById('taskInput');
    const taskDate = document.getElementById('taskDate');
    const taskList = document.getElementById('taskList');

    function addTask() {
        const taskText = taskInput.value.trim();
        const dateValue = taskDate.value;

        if (taskText === '' && dateValue === '') return;

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span class="task-text">${dateValue ? dateValue + ' - ' : ''}${taskText}</span>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        // delete
        const deleteBtn = listItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => listItem.remove());

        // edit
        const editBtn = listItem.querySelector('.edit-btn');
        editBtn.addEventListener('click', () => {
            const taskSpan = listItem.querySelector('.task-text');
            const currentText = taskSpan.textContent;

            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentText;
            listItem.replaceChild(input, taskSpan);

            input.addEventListener('blur', () => {
                const span = document.createElement('span');
                span.className = 'task-text';
                span.textContent = input.value;
                listItem.replaceChild(span, input);
            });
        });

        taskList.appendChild(listItem);
        taskInput.value = '';
        taskDate.value = '';
    }

    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
});
