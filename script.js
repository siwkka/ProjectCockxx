// Мобильное меню
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

burgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    // Анимация бургера в крестик
    const spans = burgerBtn.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

function closeMenu() {
    mobileMenu.classList.remove('active');
    const spans = burgerBtn.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
}

// Плавная прокрутка
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        closeMenu();
    }
}

// Подсветка активного раздела при скролле
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

function updateActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Анимация карточек при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимации к элементам
document.querySelectorAll('.tech-card, .spec-detail, .view-card, .spec-item, .car-stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Анимация вида машины
const viewCards = document.querySelectorAll('.view-card');
viewCards.forEach(card => {
    card.addEventListener('click', function() {
        // Убираем активный класс у всех карточек
        viewCards.forEach(c => c.classList.remove('active'));
        // Добавляем активный класс текущей карточке
        this.classList.add('active');
        
        // Анимация смены вида
        const carImage = document.getElementById('carImage');
        carImage.style.transform = 'scale(0.95)';
        carImage.style.opacity = '0.7';
        
        setTimeout(() => {
            carImage.style.transform = 'scale(1)';
            carImage.style.opacity = '1';
        }, 300);
    });
});

// Обработка формы
const techForm = document.getElementById('techForm');
techForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Получаем данные формы
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Проверяем обязательные поля
    if (!data.name || !data.email) {
        alert('Пожалуйста, заполните обязательные поля');
        return;
    }
    
    // Имитация отправки
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    
    // Имитация задержки отправки
    setTimeout(() => {
        // Показываем успех
        submitBtn.textContent = '✅ Отправлено!';
        submitBtn.style.background = 'linear-gradient(45deg, #22c55e, #16a34a)';
        
        // Сбрасываем форму через 2 секунды
        setTimeout(() => {
            techForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.style.background = 'linear-gradient(45deg, #ff5800, #ff8c00)';
            
            // Показываем сообщение об успехе
            showNotification('Запрос успешно отправлен! Мы свяжемся с вами в ближайшее время.');
        }, 2000);
    }, 1500);
});

// Функция показа уведомления
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff5800, #ff8c00);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        font-weight: 500;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Добавляем стили для анимации уведомления
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    // Плавное появление страницы
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Анимация для секций
    document.querySelectorAll('section').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
        
        observer.observe(section);
    });
    
    // Обновляем активную навигацию при загрузке
    updateActiveNav();
});

// Обработка кликов по навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            scrollToSection(targetId.substring(1));
        }
    });
});

// Hover эффекты для карточек характеристик
document.querySelectorAll('.spec-detail, .tech-card, .view-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Параллакс эффект для машины
window.addEventListener('scroll', () => {
    const carImage = document.getElementById('carImage');
    if (carImage) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        carImage.style.transform = `translateY(${rate}px) scale(1.05)`;
    }
});