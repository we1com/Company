const btn = document.getElementById('theme-btn');

btn.addEventListener('click', function() {
    // 1. Переключаем тему
    document.body.classList.toggle('light-theme');
    
    // 2. Добавляем класс тряски
    btn.classList.add('shake-animation');
    
    // 3. Удаляем класс через 300мс (время анимации), чтобы можно было трясти снова
    setTimeout(() => {
        btn.classList.remove('shake-animation');
    }, 300);
});
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 50) {
        header.classList.add('header--scrolled');
    } else {
        header.classList.remove('header--scrolled');
    }
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Если хочешь, чтобы анимация повторялась каждый раз при скролле вверх-вниз:
             entry.target.classList.remove('show'); 
        }
    });
}, {
    threshold: 0.1 // Процент видимости блока (0.1 = 10%)
});

// Находим все элементы с классом hidden и запускаем слежку
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));