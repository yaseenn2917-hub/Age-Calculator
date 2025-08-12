const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const calculateBtn = document.getElementById('calculate-btn');
const resultSection = document.getElementById('result');
const ageDisplay = document.getElementById('age-display');
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');
const errorMessage = document.getElementById('error-message');

calculateBtn.addEventListener('click', calculateAge);

document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateAge();
    }
});

dayInput.addEventListener('input', validateDay);
monthInput.addEventListener('input', validateMonth);
yearInput.addEventListener('input', validateYear);

function validateDay() {
    const day = parseInt(dayInput.value);
    if (day < 1 || day > 31) {
        dayInput.style.borderColor = '#ff6b6b';
    } else {
        dayInput.style.borderColor = '#e1e5e9';
    }
}

function validateMonth() {
    const month = parseInt(monthInput.value);
    if (month < 1 || month > 12) {
        monthInput.style.borderColor = '#ff6b6b';
    } else {
        monthInput.style.borderColor = '#e1e5e9';
    }
}

function validateYear() {
    const year = parseInt(yearInput.value);
    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear) {
        yearInput.style.borderColor = '#ff6b6b';
    } else {
        yearInput.style.borderColor = '#e1e5e9';
    }
}

function calculateAge() {
    hideError();
    
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    
    if (!validateInputs(day, month, year)) {
        return;
    }
    
    const birthDate = new Date(year, month - 1, day);
    
    if (birthDate.getDate() !== day || birthDate.getMonth() !== month - 1 || birthDate.getFullYear() !== year) {
        showError('Please enter a valid date.');
        return;
    }
    
    const today = new Date();
    if (birthDate > today) {
        showError('Birth date cannot be in the future.');
        return;
    }
    
    const age = calculateExactAge(birthDate, today);
    displayAge(age);
}

function validateInputs(day, month, year) {
    const currentYear = new Date().getFullYear();
    

    if (!day || !month || !year) {
        showError('Please fill in all fields.');
        return false;
    }
    

    if (day < 1 || day > 31) {
        showError('Day must be between 1 and 31.');
        return false;
    }
    
    if (month < 1 || month > 12) {
        showError('Month must be between 1 and 12.');
        return false;
    }

    if (year < 1900 || year > currentYear) {
        showError(`Year must be between 1900 and ${currentYear}.`);
        return false;
    }
    
    return true;
}

function calculateExactAge(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    
    
    if (days < 0) {
        months--;
        const lastDayOfPrevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
        days += lastDayOfPrevMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

function displayAge(age) {
    animateNumber(yearsSpan, age.years);
    animateNumber(monthsSpan, age.months);
    animateNumber(daysSpan, age.days);
    
    resultSection.classList.add('show');
    
    const ageItems = document.querySelectorAll('.age-item');
    ageItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.style.animation = 'none';
        setTimeout(() => {
            item.style.animation = 'bounceIn 0.6s ease-out';
        }, index * 100);
    });
}

function animateNumber(element, targetNumber) {
    const startNumber = 0;
    const duration = 1000; 
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easeOutQuart);
        
        element.textContent = currentNumber;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            element.textContent = targetNumber;
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');

    resultSection.classList.remove('show');
    setTimeout(hideError, 5000);
}

function hideError() {
    errorMessage.classList.remove('show');
}
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    calculateBtn.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(-1px) scale(0.98)';
    });
    
    calculateBtn.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-3px) scale(1)';
    });
    
    calculateBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

function getAgeFacts(years) {
    const facts = [
        `You have lived for approximately ${years * 365.25} days!`,
        `That's about ${Math.floor(years * 365.25 * 24)} hours of life experience!`,
        `You've experienced ${years} New Year celebrations!`,
        `You've seen ${years} birthdays come and go!`
    ];
    
    return facts[Math.floor(Math.random() * facts.length)];
}

