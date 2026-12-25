// Bài 16 - Ứng dụng Quản lý danh sách việc cần làm (To-do List)

const STORAGE_KEY = 'cse122_ex16_todos';

const DEFAULT_TODOS = [
    { id: 1, text: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, text: 'Làm bài tập CSS Grid', done: false },
    { id: 3, text: 'Quay video OBS nộp bài', done: false }
];

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const listEl = document.getElementById('todo-list');
const counterEl = document.getElementById('todo-counter');

let todos = loadTodos();

function loadTodos() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (err) {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }
    return DEFAULT_TODOS.slice();
}

function saveTodos() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (err) {
        // Bỏ qua nếu không lưu được
    }
}

function renderTodos() {
    listEl.innerHTML = '';

    todos.forEach(function (item) {
        const li = document.createElement('li');
        li.className = 'todo-item' + (item.done ? ' done' : '');

        const label = document.createElement('label');
        label.className = 'todo-label';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = item.done;
        checkbox.addEventListener('change', function () {
            item.done = checkbox.checked;
            saveTodos();
            renderTodos();
        });

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = item.text;

        label.appendChild(checkbox);
        label.appendChild(span);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-delete';
        delBtn.textContent = 'Xoá';
        delBtn.addEventListener('click', function () {
            todos = todos.filter(function (t) {
                return t.id !== item.id;
            });
            saveTodos();
            renderTodos();
        });

        li.appendChild(label);
        li.appendChild(delBtn);
        listEl.appendChild(li);
    });

    const remaining = todos.filter(function (t) {
        return !t.done;
    }).length;
    counterEl.textContent = 'Còn ' + remaining + ' việc chưa hoàn thành';
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
        input.focus();
        return;
    }

    todos.push({
        id: Date.now(),
        text: text,
        done: false
    });
    input.value = '';
    saveTodos();
    renderTodos();
});

renderTodos();
