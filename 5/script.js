// === ДАННЫЕ ===
let entries = [];
let selectedDate = '';
let selectedMood = '';

// === DOM ===
const dateInput = document.getElementById('dateInput');
const selectedMoodDisplay = document.getElementById('selectedMood');
const commentInput = document.getElementById('commentInput');
const saveBtn = document.getElementById('saveBtn');
const entriesList = document.getElementById('entriesList');
const emojiButtons = document.querySelectorAll('.emoji');

// === LOCALSTORAGE ===

function loadEntries() {
    const saved = localStorage.getItem('moodEntries');
    if (saved) {
        entries = JSON.parse(saved);
    }
}

function saveEntries() {
    localStorage.setItem('moodEntries', JSON.stringify(entries));
}

// === ДАТЫ ===

function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// === ЭМОДЗИ ===

const moodEmojis = {
    great: '😍',
    good: '😊',
    okay: '😐',
    bad: '😔',
    terrible: '😢'
};

const moodNames = {
    great: 'Отлично',
    good: 'Хорошо',
    okay: 'Нормально',
    bad: 'Плохо',
    terrible: 'Ужасно'
};

// === РЕНДЕРИНГ ===

function renderEntries() {
    if (entries.length === 0) {
        entriesList.innerHTML = '<div class="empty">Нет записей</div>';
        return;
    }

    // Сортируем от новых к старым
    const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

    entriesList.innerHTML = sorted.map(entry => `
        <div class="entry">
            <div class="header">
                <span class="date">${formatDate(entry.date)}</span>
                <span class="mood">${moodEmojis[entry.mood] || '😊'}</span>
            </div>
            ${entry.comment ? `<div class="comment">${entry.comment}</div>` : ''}
            <button class="delete" onclick="deleteEntry('${entry.date}')">Удалить</button>
        </div>
    `).join('');
}

// === СОХРАНЕНИЕ ===

function saveEntry() {
    // Проверяем
    if (!selectedDate) {
        alert('Выберите дату!');
        return;
    }
    
    if (!selectedMood) {
        alert('Выберите эмоцию!');
        return;
    }

    const comment = commentInput.value.trim();

    // Проверяем, есть ли запись на эту дату
    const existing = entries.find(e => e.date === selectedDate);
    
    if (existing) {
        // Обновляем
        existing.mood = selectedMood;
        existing.comment = comment;
    } else {
        // Добавляем новую
        entries.push({
            date: selectedDate,
            mood: selectedMood,
            comment: comment
        });
    }

    saveEntries();
    renderEntries();
    
    // Очищаем форму
    selectedMood = '';
    commentInput.value = '';
    selectedMoodDisplay.textContent = 'Выбрано: -';
    emojiButtons.forEach(btn => btn.classList.remove('active'));
    
    alert(' Сохранено!');
}

// === УДАЛЕНИЕ ===

function deleteEntry(date) {
    if (!confirm('Удалить запись?')) return;
    
    entries = entries.filter(e => e.date !== date);
    saveEntries();
    renderEntries();
}

// === ЗАГРУЗКА ЗАПИСИ ПРИ ВЫБОРЕ ДАТЫ ===

function loadEntryForDate(date) {
    const entry = entries.find(e => e.date === date);
    
    if (entry) {
        // Загружаем существующую запись
        selectMood(entry.mood);
        commentInput.value = entry.comment || '';
    } else {
        // Очищаем
        selectedMood = '';
        commentInput.value = '';
        selectedMoodDisplay.textContent = 'Выбрано: -';
        emojiButtons.forEach(btn => btn.classList.remove('active'));
    }
}

// === ВЫБОР ЭМОДЗИ ===

function selectMood(mood) {
    selectedMood = mood;
    
    emojiButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.mood === mood) {
            btn.classList.add('active');
        }
    });
    
    selectedMoodDisplay.textContent = `Выбрано: ${moodEmojis[mood]} ${moodNames[mood]}`;
}

// === ИНИЦИАЛИЗАЦИЯ ===

function init() {
    loadEntries();
    
    // Сегодняшняя дата
    const today = new Date().toISOString().split('T')[0];
    selectedDate = today;
    dateInput.value = today;
    
    // Загружаем запись за сегодня
    loadEntryForDate(today);
    renderEntries();

    // Обработчики
    
    // Смена даты
    dateInput.addEventListener('change', function() {
        selectedDate = this.value;
        loadEntryForDate(selectedDate);
    });

    // Выбор эмоции
    emojiButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            selectMood(this.dataset.mood);
        });
    });

    // Кнопка сохранить
    saveBtn.addEventListener('click', saveEntry);
    
    // Ctrl+Enter для сохранения
    commentInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            saveEntry();
        }
    });
}

// Запускаем
init();