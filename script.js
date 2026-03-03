const mainTitle = document.getElementById('main-title');
const themeBtn = document.querySelector('#theme-toggle');
const addBtn = document.querySelector('#add-btn');
const input = document.querySelector('#user-input');
const list = document.querySelector('#list');
const taskCount = document.querySelector('#task-count');
const clearBtn = document.querySelector('#clear-list');

mainTitle.textContent = 'Привет, студенты! Я теперь живой!';
mainTitle.style.color = 'royalblue';
mainTitle.style.fontSize = '40px';

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

function addTask() {
    if (!input.value.trim()) return;

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = input.value;

    const date = document.createElement('small');
    date.textContent = ` (${new Date().toLocaleDateString()})`;

    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌';

    li.append(span, date, editBtn, deleteBtn);
    list.append(li);

    input.value = '';
    updateCount();
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
    if (e.key == 'Enter') addTask();
});

list.addEventListener('click', (e) => {
    const li = e.target.parentElement;

    if (e.target.tagName == 'SPAN') {
        e.target.classList.toggle('completed');
    }

    if (e.target.textContent == '✏️') {
        const span = li.querySelector('span');
        const text = prompt('Редактировать задачу:', span.textContent);
        if (text) span.textContent = text;
    }

    if (e.target.textContent == '❌') {
        li.remove();
        updateCount();
    }
});

function updateCount() {
    taskCount.textContent = list.children.length;
}

clearBtn.addEventListener('click', () => {
    if (confirm('Удалить весь список?')) {
        list.innerHTML = '';
        updateCount();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key == 'Escape') {
        alert('Вы нажали ESC!');
    }
});
