// Мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Меняем иконку при открытии/закрытии
            navToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }
    
    // Закрываем меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (navToggle) navToggle.textContent = '☰';
        });
    });
    
    // Кнопка "Наверх"
    const scrollBtn = document.querySelector('.scroll-top');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Плавная прокрутка для якорных ссылок (если будут)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Фильтрация товаров на странице продукции
    const filterButtons = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');
    
    if (filterButtons.length > 0 && products.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Убираем активный класс у всех кнопок
                filterButtons.forEach(b => b.classList.remove('active'));
                // Добавляем активный класс текущей кнопке
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                products.forEach(product => {
                    if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                        product.style.display = 'block';
                        product.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Модальное окно для деталей товара
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');
    const detailBtns = document.querySelectorAll('.product-detail-btn');
    
    // Данные товаров для модального окна
    const productsData = {
        1: { name: 'Пломбир классический', desc: 'Настоящий советский пломбир по ГОСТу. Жирность 15%. Состав: молоко цельное, сливки, сахар, ванилин. Без растительных жиров и консервантов.', price: '99 ₽', ingredients: 'Молоко, сливки, сахар, ванилин' },
        2: { name: 'Крем-брюле', desc: 'Нежное мороженое с карамельным вкусом. Добавлен топлёный молоко и карамельный сироп. Идеальный десерт для сладкоежек.', price: '109 ₽', ingredients: 'Молоко, сливки, сахар, карамельный сироп, топлёное молоко' },
        3: { name: 'Ванильное мороженое', desc: 'Классическая ваниль из натуральных стручков Мадагаскара. Нежный вкус без оттенков.', price: '89 ₽', ingredients: 'Молоко, сливки, сахар, экстракт ванили' },
        4: { name: 'Фруктовый лёд "Манго-маракуйя"', desc: 'Освежающий десерт из натурального фруктового сока. Без сахара и молока. Идеально для жаркого дня.', price: '79 ₽', ingredients: 'Сок манго, сок маракуйи, вода, натуральный подсластитель' },
        5: { name: 'Фисташковый пломбир', desc: 'Премиальный пломбир с итальянскими фисташками. Ручная работа, яркий ореховый вкус.', price: '189 ₽', ingredients: 'Молоко, сливки, фисташковая паста, сахар' },
        6: { name: 'Эскимо в шоколаде', desc: 'Пломбир в хрустящей шоколадной глазури с посыпкой. Любимое лакомство с детства.', price: '119 ₽', ingredients: 'Молоко, сливки, сахар, шоколадная глазурь, вафельная крошка' }
    };
    
    if (modal && detailBtns.length > 0) {
        detailBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                const product = productsData[productId];
                
                if (product) {
                    modalBody.innerHTML = `
                        <h2>${product.name}</h2>
                        <img src="https://via.placeholder.com/400x400/a8e6cf/2c3e50?text=${encodeURIComponent(product.name)}" alt="${product.name}" style="width: 100%; border-radius: 15px; margin: 15px 0;">
                        <p><strong>Цена:</strong> ${product.price}</p>
                        <p><strong>Описание:</strong> ${product.desc}</p>
                        <p><strong>Состав:</strong> ${product.ingredients}</p>
                        <button class="btn btn-primary" style="margin-top: 20px;" onclick="closeModalFunc()">Закрыть</button>
                    `;
                } else {
                    modalBody.innerHTML = `
                        <h2>Информация о товаре</h2>
                        <p>Детальное описание товара временно недоступно.</p>
                        <img src="https://via.placeholder.com/400x400/a8e6cf/2c3e50?text=Мороженое+Холодок" alt="Мороженое" style="width: 100%; border-radius: 15px; margin: 15px 0;">
                        <button class="btn btn-primary" onclick="closeModalFunc()">Закрыть</button>
                    `;
                }
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });
        
        // Закрытие модального окна
        if (closeModal) {
            closeModal.addEventListener('click', closeModalFunc);
        }
        
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModalFunc();
            }
        });
    }
    
    function closeModalFunc() {
        const modal = document.getElementById('product-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Обработка формы обратной связи
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[placeholder="Ваше имя"]')?.value;
            const email = this.querySelector('input[placeholder="Email"]')?.value;
            const subject = this.querySelector('input[placeholder="Тема"]')?.value;
            const message = this.querySelector('textarea')?.value;
            
            if (name && email && message) {
                alert(`Спасибо, ${name}! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.`);
                this.reset();
            } else {
                alert('Пожалуйста, заполните все обязательные поля (имя, email, сообщение).');
            }
        });
    }
    
    // Добавляем анимацию при скролле (появление элементов)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками товаров и преимуществ
    document.querySelectorAll('.advantage-card, .product-card, .team-card, .step-card, .quality-card, .media-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Эффект наведения для кнопок
    const allBtns = document.querySelectorAll('.btn');
    allBtns.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Добавляем год в копирайт автоматически
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright) {
        const currentYear = new Date().getFullYear();
        copyright.innerHTML = copyright.innerHTML.replace('2024', currentYear);
    }
});

// Глобальная функция для закрытия модалки (чтобы работала из onclick)
window.closeModalFunc = function() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// Эффект для активной ссылки в меню (подсветка текущей страницы)
function setActiveNavLink() {
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.style.color = '#8a2be2';
            link.style.fontWeight = '800';
        }
    });
}

// Вызываем после загрузки DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setActiveNavLink);
} else {
    setActiveNavLink();
}

// Плавное появление хедера при скролле
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    if (header) {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 25px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
        }
        lastScroll = currentScroll;
    }
});

// Добавляем стиль для анимации fadeIn
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);