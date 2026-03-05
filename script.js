// Створіть слайдер на сторінці, який показує зображення. При переміщенні слайдера виконуйте деякі дії, наприклад, змінюйте розмір зображення. Використайте debounce для того, щоб ці дії виконувалися не занадто часто при швидкому переміщенні слайдера.

const sliderEl = document.querySelector(".slider");
const inputEl = document.querySelector(".slider__input");
const imgEl = document.querySelector(".slider__image");

inputEl.addEventListener("input", _.debounce((event) => {
    imgEl.style.maxWidth = event.target.value + "%";
}, 250));

// ================================================================================================

// Потрібно забезпечити плавне переміщення об'єкту при русі мишкою. Рішення: використовуйте метод debounce з бібліотеки lodash. Встановіть час затримки в мілісекундах, наприклад 100мс, і передайте функцію, яка буде виконуватися при переміщенні мишкою.

const boxEl = document.querySelector("#box");

boxEl.addEventListener("mousemove", _.debounce((event) => {
    boxEl.style.left = event.clientX + "px";
    boxEl.style.top = event.clientY + "px";
}, 100))