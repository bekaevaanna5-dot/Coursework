// Плавная прокрутка к разделам по клику в меню
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Функция для прокрутки к форме записи на экскурсию
function scrollToForm() {
  document.querySelector('#tour').scrollIntoView({
    behavior: 'smooth'
  });
}

// Валидация и обработка формы записи на экскурсию
document.getElementById('tourForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Получаем значения полей
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const childAge = document.getElementById('childAge').value;

  // Проверяем заполнены ли поля
  if (!name || !phone || !childAge) {
    alert('Пожалуйста, заполните все поля формы.');
    return;
  }

  // Проверяем корректность телефона (минимум 10 цифр)
  const phoneRegex = /^\+?[0-9]{10,}$/;
  if (!phoneRegex.test(phone)) {
    alert('Введите корректный номер телефона (минимум 10 цифр).');
    return;
  }

  // Проверяем возраст ребёнка (от 1 до 7 лет)
  if (childAge < 1 || childAge > 7) {
    alert('Возраст ребёнка должен быть от 1 до 7 лет.');
    return;
  }

  // Если всё корректно — отправляем данные (здесь можно добавить отправку на сервер)
  alert(`Заявка принята!\n\nИмя: ${name}\nТелефон: ${phone}\nВозраст ребёнка: ${childAge} лет`);

  // Очищаем форму
  this.reset();
});

// Адаптивное меню (для мобильных устройств)
function initMobileMenu() {
  const nav = document.querySelector('.nav ul');
  const menuToggle = document.createElement('div');
  menuToggle.className = 'menu-toggle';
  menuToggle.innerHTML = '☰';
  document.querySelector('.header').appendChild(menuToggle);

  menuToggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  });

  // Скрываем меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && !e.target.matches('.menu-toggle')) {
      nav.style.display = 'none';
    }
  });
}

// Запуск адаптивного меню на мобильных устройствах
if (window.innerWidth < 768) {
  initMobileMenu();
}

// Изменение стиля шапки при прокрутке
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    header.style.backgroundColor = '#fff';
  }
});

// Lazy loading для изображений (оптимизация загрузки)
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => {
    imageObserver.observe(img);
  });
});