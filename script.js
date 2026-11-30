// === ЗАВДАННЯ 1: Обробка подій <BODY> ===
function logBodyEvent(message) {
    const logBox = document.getElementById('bodyLog');
    if (logBox) {
        const time = new Date().toLocaleTimeString();
        logBox.innerHTML += `[${time}] ${message}<br>`;
        logBox.scrollTop = logBox.scrollHeight;
    }
}

// === ЗАВДАННЯ 2: Обробка подій для тегів H1, H2, B, I ===
function handleTagClick(element, tagName) {
    element.style.backgroundColor = '#ffeaa7';
    element.style.color = '#d63031';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onclick:</strong> Ви клікнули на тег &lt;${tagName}&gt;. Колір тексту змінено на червоний.`;
}

function handleTagDblClick(element, tagName) {
    element.style.fontStyle = element.style.fontStyle === 'italic' ? 'normal' : 'italic';
    element.style.borderBottom = '2px solid #0984e3';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія ondblclick:</strong> Подвійний клік по тегу &lt;${tagName}&gt;. Додано підкреслення.`;
}

function handleTagOver(element) {
    element.style.backgroundColor = '#dfe6e9';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onmouseover:</strong> Курсор наведено на елемент &lt;${element.tagName}&gt;.`;
}

function handleTagOut(element) {
    element.style.backgroundColor = 'transparent';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onmouseout:</strong> Курсор покинув елемент &lt;${element.tagName}&gt;.`;
}

// === ЗАВДАННЯ 3.11 (Варіант 11): Розробник веб-проєкту ===
function runDeveloperTask() {
    const output = document.getElementById('developerOutput');
    const authorMeta = document.querySelector('meta[name="author"]');
    const authorName = authorMeta ? authorMeta.getAttribute('content') : 'Не вказано';

    const info = [
        `Розробник веб-проєкту: ${authorName}`,
        `Варіант завдання: №11`,
        `Навчальний заклад: ЧНУ ім. Юрія Федьковича (ФМІ / КН)`,
        `Дисципліна: Веб-програмування (Лабораторна робота №7)`,
        `Дата перевірки: ${new Date().toLocaleDateString('uk-UA')}`
    ].join('\n');

    output.value = info;
}

// === ЗАВДАННЯ 4: Обробка подій миші для малюнків ===
function imgMouseOver(img) {
    img.style.transform = 'scale(1.08)';
    img.style.borderColor = '#e67e22';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseover:</strong> Зображення збільшено при наведенні.';
}

function imgMouseOut(img) {
    img.style.transform = 'scale(1)';
    img.style.borderColor = '#ccc';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseout:</strong> Розмір зображення відновлено.';
}

function imgClick(img, name) {
    alert(`Ви натиснули лівою кнопкою миші на ${name}!`);
    document.getElementById('imgStatus').innerHTML = `<strong>onclick:</strong> Клік по ${name}.`;
}

function imgMouseDown(img) {
    img.style.opacity = '0.6';
    document.getElementById('imgStatus').innerHTML = '<strong>onmousedown:</strong> Кнопку миші затиснуто на зображенні.';
}

function imgMouseUp(img) {
    img.style.opacity = '1';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseup:</strong> Кнопку миші відпущено.';
}

function imgDblClick(img, name) {
    img.style.borderRadius = img.style.borderRadius === '50%' ? '6px' : '50%';
    document.getElementById('imgStatus').innerHTML = `<strong>ondblclick:</strong> Змінено форму рамки для ${name}.`;
}

// === ЗАВДАННЯ 5.1 та 5.3 (Варіант 11): Пошук кількості слів та цифр ===
function runRegexTask() {
    const text = document.getElementById('inputText').value;
    const output = document.getElementById('regexOutput');

    // 5.1. Знайти всі слова (підтримка українських, латинських літер та апострофа)
    const allWords = text.match(/[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’]+/g) || [];

    // 5.3. Знайти всі окремі цифри у тексті
    const allDigits = text.match(/\d/g) || [];

    output.value = [
        `5.1. Загальна кількість слів у тексті: ${allWords.length}`,
        `--------------------------------------------------`,
        `5.3. Знайдені цифри (кількість: ${allDigits.length}): ${allDigits.length ? allDigits.join(', ') : 'цифр не знайдено'}`
    ].join('\n');
}

// === ЗАВДАННЯ 6.11 (Варіант 11): Вилучення всіх від'ємних елементів масиву A ===
function runArrayTask() {
    const rawInput = document.getElementById('arrayInput').value;
    const output = document.getElementById('arrayOutput');

    // Формуємо початковий одновимірний масив A розміру N
    const arrayA = rawInput
        .split(',')
        .map(item => Number(item.trim()))
        .filter(num => !isNaN(num));

    const initialSize = arrayA.length;
    const initialCopy = [...arrayA];

    // Вилучаємо всі від'ємні елементи (< 0) безпосередньо з масиву A
    for (let i = arrayA.length - 1; i >= 0; i--) {
        if (arrayA[i] < 0) {
            arrayA.splice(i, 1);
        }
    }

    output.value = [
        `Початковий масив A (розмір N = ${initialSize}): [${initialCopy.join(', ')}]`,
        `Масив A після вилучення від'ємних елементів (новий розмір = ${arrayA.length}): [${arrayA.join(', ')}]`
    ].join('\n');
}