// Modern Dental Clinic Website JavaScript
class DentalClinicApp {
  constructor() {
    this.currentSlide = 0;
    this.slidesCount = 3;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.initSmoothScroll();
    this.initScrollAnimations();
    this.initPhoneMask();
    this.initDatePicker();
    this.initCalculator();
  }

  // Event Listeners Setup
  setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
      menuToggle.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Modal functionality
    this.setupModals();

    // Reviews slider
    this.initReviewsSlider();

    // Form submissions
    this.setupForms();

    // Header scroll effect
    window.addEventListener('scroll', () => this.handleHeaderScroll());

    // Close mobile menu on navigation
    document.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });
  }

  // Mobile Menu
  toggleMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active')
      ? 'hidden'
      : '';
  }

  closeMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    menuToggle.classList.remove('active');
    nav.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Modal Functionality
  setupModals() {
    // Open modals
    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const modalType = btn.getAttribute('data-modal');
        this.openModal(modalType);
      });
    });

    // Close modals
    document.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeModal());
    });

    // Close modal on overlay click
    document.querySelectorAll('.modal').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (
          e.target === modal ||
          e.target.classList.contains('modal__overlay')
        ) {
          this.closeModal();
        }
      });
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });
  }

  openModal(type) {
    const modal = document.getElementById(`${type}-modal`);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Focus first input if exists
      const firstInput = modal.querySelector('input, select, textarea');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 100);
      }
    }
  }

  closeModal() {
    document.querySelectorAll('.modal').forEach((modal) => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }

  // Reviews Slider
  initReviewsSlider() {
    const track = document.getElementById('reviews-track');
    const prevBtn = document.getElementById('reviews-prev');
    const nextBtn = document.getElementById('reviews-next');
    const dots = document.querySelectorAll('.reviews__dot');

    if (!track || !prevBtn || !nextBtn) return;

    // Navigation buttons
    prevBtn.addEventListener('click', () => this.prevSlide());
    nextBtn.addEventListener('click', () => this.nextSlide());

    // Dots navigation
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    // Auto-play slider
    this.startSliderAutoPlay();

    // Pause on hover
    track.parentElement.addEventListener('mouseenter', () =>
      this.stopSliderAutoPlay()
    );
    track.parentElement.addEventListener('mouseleave', () =>
      this.startSliderAutoPlay()
    );
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slidesCount;
    this.updateSlider();
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slidesCount) % this.slidesCount;
    this.updateSlider();
  }

  goToSlide(index) {
    this.currentSlide = index;
    this.updateSlider();
  }

  updateSlider() {
    const track = document.getElementById('reviews-track');
    const dots = document.querySelectorAll('.reviews__dot');

    if (track) {
      track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
    }

    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentSlide);
    });
  }

  startSliderAutoPlay() {
    this.sliderInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopSliderAutoPlay() {
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
  }

  // Forms Setup
  setupForms() {
    const appointmentForm = document.getElementById('appointment-form');
    const callbackForm = document.getElementById('callback-form');

    if (appointmentForm) {
      appointmentForm.addEventListener('submit', (e) =>
        this.handleFormSubmit(e, 'appointment')
      );
    }

    if (callbackForm) {
      callbackForm.addEventListener('submit', (e) =>
        this.handleFormSubmit(e, 'callback')
      );
    }

    // Real-time validation
    document
      .querySelectorAll('input[required], select[required]')
      .forEach((input) => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearFieldError(input));
      });
  }

  async handleFormSubmit(e, type) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    // Validate form
    if (!this.validateForm(form)) {
      return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      // Simulate API call
      await this.simulateApiCall(formData, type);

      // Show success
      this.showSuccess();

      // Reset form
      form.reset();
    } catch (error) {
      console.error('Form submission error:', error);
      this.showError('Произошла ошибка. Попробуйте еще раз.');
    } finally {
      // Remove loading state
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  }

  simulateApiCall(formData, type) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(
          'Form submitted:',
          Object.fromEntries(formData),
          'Type:',
          type
        );
        resolve();
      }, 1500);
    });
  }

  validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll(
      'input[required], select[required], textarea[required]'
    );

    requiredFields.forEach((field) => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
      errorMessage = 'Это поле обязательно для заполнения';
      isValid = false;
    }

    // Phone validation
    if (field.type === 'tel' && value) {
      const phoneRegex =
        /^[\+]?[7|8]?[\s\-\.]?[\(]?[489][0-9]{2}[\)]?[\s\-\.]?[0-9]{3}[\s\-\.]?[0-9]{2}[\s\-\.]?[0-9]{2}$/;
      if (!phoneRegex.test(value.replace(/\D/g, ''))) {
        errorMessage = 'Введите корректный номер телефона';
        isValid = false;
      }
    }

    // Name validation
    if (field.name === 'name' && value) {
      if (value.length < 2) {
        errorMessage = 'Имя должно содержать минимум 2 символа';
        isValid = false;
      }
    }

    // Show/hide error
    this.showFieldError(field, errorMessage);
    return isValid;
  }

  showFieldError(field, message) {
    this.clearFieldError(field);

    if (message) {
      field.classList.add('error');
      const errorElement = document.createElement('span');
      errorElement.className = 'field-error';
      errorElement.textContent = message;
      field.parentNode.appendChild(errorElement);
    }
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
  }

  showSuccess() {
    this.closeModal();
    setTimeout(() => {
      const successModal = document.getElementById('success-modal');
      if (successModal) {
        this.openModal('success');
      }
    }, 300);
  }

  showError(message) {
    alert(message); // In real app, show custom error modal
  }

  // Phone Mask
  initPhoneMask() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');

    phoneInputs.forEach((input) => {
      input.addEventListener('input', (e) => {
        this.formatPhone(e.target);
      });
    });
  }

  formatPhone(input) {
    let value = input.value.replace(/\D/g, '');

    if (value.length === 0) {
      input.value = '';
      return;
    }

    if (value.length <= 1) {
      input.value = '+7';
      return;
    }

    if (value[0] === '8') {
      value = '7' + value.slice(1);
    }

    if (value[0] === '7') {
      value = value.slice(1);
    }

    // Format: +7 (XXX) XXX-XX-XX
    const formatted = `+7 (${value.slice(0, 3)}) ${value.slice(
      3,
      6
    )}-${value.slice(6, 8)}-${value.slice(8, 10)}`;
    input.value = formatted;
  }

  // Date Picker
  initDatePicker() {
    const dateInputs = document.querySelectorAll('input[type="date"]');

    dateInputs.forEach((input) => {
      // Set minimum date to today
      const today = new Date().toISOString().split('T')[0];
      input.setAttribute('min', today);
    });
  }

  // Smooth Scroll
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          });
        }
      });
    });
  }

  // Scroll Animations
  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe elements for animation
    document
      .querySelectorAll(
        '.advantage__card, .service__card, .doctor__card, .gallery__item'
      )
      .forEach((el) => {
        el.classList.add('fade-in');
        observer.observe(el);
      });
  }

  // Header Scroll Effect
  handleHeaderScroll() {
    const header = document.querySelector('.header');
    const scrollY = window.scrollY;

    if (scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active navigation link
    this.updateActiveNavLink();
  }

  updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`a[href="#${sectionId}"]`);

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav__link').forEach((link) => {
          link.classList.remove('active');
        });
        if (navLink) {
          navLink.classList.add('active');
        }
      }
    });
  }

  // Cost Calculator
  initCalculator() {
    this.calculatorData = {
      'implant-basic': { name: 'Имплантация (базовая)', price: 50000 },
      'implant-premium': { name: 'Имплантация (премиум)', price: 80000 },
      'whitening-office': { name: 'Отбеливание в клинике', price: 15000 },
      'whitening-home': { name: 'Домашнее отбеливание', price: 8000 },
      'veneer-ceramic': { name: 'Виниры керамические', price: 45000 },
      'veneer-composite': { name: 'Виниры композитные', price: 20000 },
      'orthodontics-braces': { name: 'Брекет-система', price: 80000 },
      'orthodontics-invisalign': { name: 'Элайнеры Invisalign', price: 250000 },
      'hygiene-cleaning': { name: 'Профессиональная чистка', price: 3500 },
      'hygiene-fluoride': { name: 'Фторирование', price: 2000 },
    };

    this.setupCalculator();
  }

  setupCalculator() {
    const calculatorHTML = `
            <div class="calculator">
                <h3>Калькулятор стоимости</h3>
                <div class="calculator__content">
                    <div class="calculator__services">
                        <h4>Выберите услуги:</h4>
                        <div class="calculator__options" id="calculator-options">
                            ${Object.entries(this.calculatorData)
                              .map(
                                ([key, service]) => `
                                <label class="calculator__option">
                                    <input type="checkbox" name="services" value="${key}">
                                    <span class="calculator__option-text">
                                        <span class="calculator__service-name">${
                                          service.name
                                        }</span>
                                        <span class="calculator__service-price">${service.price.toLocaleString()} ₽</span>
                                    </span>
                                </label>
                            `
                              )
                              .join('')}
                        </div>
                    </div>
                    <div class="calculator__result">
                        <div class="calculator__total">
                            <span class="calculator__total-label">Итого:</span>
                            <span class="calculator__total-price" id="calculator-total">0 ₽</span>
                        </div>
                        <div class="calculator__discount">
                            <label>
                                <input type="checkbox" id="calculator-discount">
                                Скидка 10% при оплате наличными
                            </label>
                        </div>
                        <div class="calculator__installment">
                            <label>
                                <input type="checkbox" id="calculator-installment">
                                Рассрочка 0% на 6 месяцев
                            </label>
                        </div>
                        <button class="btn btn--primary btn--full" data-modal="appointment">
                            Записаться на консультацию
                        </button>
                    </div>
                </div>
            </div>
        `;

    // Insert calculator after services section
    const servicesSection = document.querySelector('.services');
    if (servicesSection) {
      const calculatorDiv = document.createElement('div');
      calculatorDiv.innerHTML = calculatorHTML;
      calculatorDiv.className = 'calculator-section';
      servicesSection.parentNode.insertBefore(
        calculatorDiv,
        servicesSection.nextSibling
      );

      // Add calculator styles
      this.addCalculatorStyles();

      // Setup calculator functionality
      this.setupCalculatorFunctionality();
    }
  }

  setupCalculatorFunctionality() {
    const serviceCheckboxes = document.querySelectorAll(
      'input[name="services"]'
    );
    const discountCheckbox = document.getElementById('calculator-discount');
    const installmentCheckbox = document.getElementById(
      'calculator-installment'
    );
    const appointmentBtn = document.querySelector(
      '.calculator [data-modal="appointment"]'
    );

    serviceCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener('change', () => this.updateCalculatorTotal());
    });

    if (discountCheckbox) {
      discountCheckbox.addEventListener('change', () =>
        this.updateCalculatorTotal()
      );
    }

    if (installmentCheckbox) {
      installmentCheckbox.addEventListener('change', () =>
        this.updateCalculatorTotal()
      );
    }

    if (appointmentBtn) {
      appointmentBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openModal('appointment');
      });
    }
  }

  updateCalculatorTotal() {
    const serviceCheckboxes = document.querySelectorAll(
      'input[name="services"]:checked'
    );
    const discountCheckbox = document.getElementById('calculator-discount');
    const totalElement = document.getElementById('calculator-total');

    let total = 0;
    serviceCheckboxes.forEach((checkbox) => {
      const service = this.calculatorData[checkbox.value];
      if (service) {
        total += service.price;
      }
    });

    // Apply discount
    if (discountCheckbox && discountCheckbox.checked) {
      total *= 0.9; // 10% discount
    }

    // Update display
    if (totalElement) {
      totalElement.textContent = `${total.toLocaleString()} ₽`;
    }

    // Show/hide installment option
    const installmentLabel = document.querySelector('.calculator__installment');
    if (installmentLabel) {
      installmentLabel.style.display = total > 50000 ? 'block' : 'none';
    }
  }

  addCalculatorStyles() {
    const styles = `
            .calculator-section {
                background: var(--color-gray-50);
                padding: var(--spacing-16) 0;
                margin-top: var(--spacing-16);
            }
            
            .calculator {
                max-width: 800px;
                margin: 0 auto;
                background: var(--color-white);
                border-radius: var(--radius-2xl);
                padding: var(--spacing-8);
                box-shadow: var(--shadow-lg);
            }
            
            .calculator h3 {
                text-align: center;
                margin-bottom: var(--spacing-8);
                color: var(--color-gray-900);
            }
            
            .calculator__content {
                display: grid;
                grid-template-columns: 2fr 1fr;
                gap: var(--spacing-8);
            }
            
            .calculator__options {
                max-height: 400px;
                overflow-y: auto;
                padding-right: var(--spacing-4);
            }
            
            .calculator__option {
                display: block;
                padding: var(--spacing-4);
                margin-bottom: var(--spacing-3);
                border: 2px solid var(--color-gray-200);
                border-radius: var(--radius-lg);
                cursor: pointer;
                transition: all var(--transition-base);
            }
            
            .calculator__option:hover {
                border-color: var(--color-primary);
                background: var(--color-accent-warm);
            }
            
            .calculator__option input[type="checkbox"] {
                display: none;
            }
            
            .calculator__option input[type="checkbox"]:checked + .calculator__option-text {
                color: var(--color-primary);
            }
            
            .calculator__option input[type="checkbox"]:checked + .calculator__option-text::before {
                content: '✓';
                color: var(--color-primary);
                font-weight: bold;
            }
            
            .calculator__option-text {
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: var(--color-gray-700);
                transition: color var(--transition-base);
            }
            
            .calculator__option-text::before {
                content: '○';
                margin-right: var(--spacing-2);
                color: var(--color-gray-400);
            }
            
            .calculator__service-name {
                flex: 1;
            }
            
            .calculator__service-price {
                font-weight: 600;
                color: var(--color-gray-900);
            }
            
            .calculator__result {
                background: var(--color-accent-warm);
                padding: var(--spacing-6);
                border-radius: var(--radius-xl);
            }
            
            .calculator__total {
                text-align: center;
                margin-bottom: var(--spacing-6);
                padding: var(--spacing-4);
                background: var(--color-white);
                border-radius: var(--radius-lg);
            }
            
            .calculator__total-label {
                display: block;
                font-size: var(--font-size-sm);
                color: var(--color-gray-600);
                margin-bottom: var(--spacing-2);
            }
            
            .calculator__total-price {
                display: block;
                font-size: var(--font-size-2xl);
                font-weight: 700;
                color: var(--color-primary);
            }
            
            .calculator__discount,
            .calculator__installment {
                margin-bottom: var(--spacing-4);
            }
            
            .calculator__discount label,
            .calculator__installment label {
                display: flex;
                align-items: center;
                gap: var(--spacing-2);
                font-size: var(--font-size-sm);
                color: var(--color-gray-600);
                cursor: pointer;
            }
            
            .calculator__discount input,
            .calculator__installment input {
                width: auto;
            }
            
            @media (max-width: 768px) {
                .calculator__content {
                    grid-template-columns: 1fr;
                }
                
                .calculator__options {
                    max-height: 300px;
                }
            }
        `;

    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new DentalClinicApp();
});

// Additional utility functions
class Utils {
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }

  static formatCurrency(amount) {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
    }).format(amount);
  }
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DentalClinicApp, Utils };
}
