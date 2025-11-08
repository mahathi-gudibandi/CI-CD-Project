// Quotes array - one for each day from Nov 8-20, 2025 (13 quotes)
const quotes = [
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Every moment is a fresh beginning. - T.S. Eliot",
    "Turn your wounds into wisdom. - Oprah Winfrey",
    "Dream big. Start small. Act now. - Robin Sharma",
    "Simplicity is the ultimate sophistication. - Leonardo da Vinci",
    "You are doing great. Keep going! - Unknown",
    "Success is not final; failure is not fatal. - Winston Churchill",
    "Be the energy you want to attract. - Unknown",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Innovation distinguishes between a leader and a follower. - Steve Jobs",
    "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "Strive not to be a success, but rather to be of value. - Albert Einstein"
];

// Animation classes array
const animations = [
    'animate-fade-in',
    'animate-slide-up',
    'animate-slide-down',
    'animate-zoom-in',
    'animate-rotate-in',
    'animate-bounce-in',
    'animate-flip-in',
    'animate-scale-in'
];

// Quote transition types
const transitionTypes = ['fade', 'slide', 'scale', 'typewriter'];
let currentTransitionType = 'fade';

// Date range: November 8-20, 2025
const START_DATE = new Date('2025-11-08');
const END_DATE = new Date('2025-11-20');

// Get current date or use today's date
function getCurrentDate() {
    const today = new Date();
    if (today >= START_DATE && today <= END_DATE) {
        return today;
    }
    // If outside range, use START_DATE as default
    return START_DATE;
}

// Get date index (0-12 for Nov 8-20)
function getDateIndex(date) {
    const diffTime = date - START_DATE;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(diffDays, quotes.length - 1));
}

// Format date as "8th November 2025"
function formatDate(date) {
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    const suffix = getDaySuffix(day);
    return `${day}${suffix} ${month} ${year}`;
}

function getDaySuffix(day) {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
    }
}

// Get quote history from localStorage
function getQuoteHistory() {
    const history = localStorage.getItem('quoteHistory');
    return history ? JSON.parse(history) : [];
}

// Save quote to history
function saveToHistory(quote, date) {
    const history = getQuoteHistory();
    const dateStr = formatDate(date);
    
    // Check if quote for this date already exists
    const existingIndex = history.findIndex(item => item.date === dateStr);
    
    const historyItem = {
        date: dateStr,
        quote: quote,
        timestamp: date.getTime()
    };
    
    if (existingIndex !== -1) {
        history[existingIndex] = historyItem;
    } else {
        history.push(historyItem);
    }
    
    // Sort by timestamp (newest first)
    history.sort((a, b) => b.timestamp - a.timestamp);
    
    // Keep only last 50 entries
    if (history.length > 50) {
        history.splice(50);
    }
    
    localStorage.setItem('quoteHistory', JSON.stringify(history));
}

// Display quote history
function displayHistory() {
    const history = getQuoteHistory();
    const historyList = document.getElementById('historyList');
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="no-history">No quotes viewed yet. Get your first quote!</p>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-date">${item.date}</div>
            <div>${item.quote}</div>
        </div>
    `).join('');
}

// Clear quote history
function clearHistory() {
    if (confirm('Are you sure you want to clear all quote history?')) {
        localStorage.removeItem('quoteHistory');
        displayHistory();
    }
}

// Get random animation class
function getRandomAnimation() {
    return animations[Math.floor(Math.random() * animations.length)];
}

// Apply animation to quote box
function applyAnimation() {
    const quoteBox = document.getElementById('quoteBox');
    // Remove all animation classes
    animations.forEach(anim => quoteBox.classList.remove(anim));
    // Add random animation
    const randomAnim = getRandomAnimation();
    quoteBox.classList.add(randomAnim);
}

// Store current quote index
let currentQuoteIndex = 0;

// Theme Management
function getTheme() {
    return localStorage.getItem('theme') || 'light';
}

function setTheme(theme) {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('themeIcon').textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        document.getElementById('themeIcon').textContent = '🌙';
    }
}

function toggleTheme() {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Initialize theme on load
function initTheme() {
    const savedTheme = getTheme();
    setTheme(savedTheme);
}

// Typewriter effect function
function typewriterEffect(element, text, speed = 30) {
    return new Promise((resolve) => {
        element.textContent = '';
        element.style.borderRight = '2px solid';
        element.style.whiteSpace = 'normal';
        element.style.overflow = 'visible';
        element.style.paddingRight = '3px';
        element.classList.add('typewriter-cursor');
        
        const color = getComputedStyle(element).color;
        element.style.borderRightColor = color;
        
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    element.style.borderRight = 'none';
                    element.style.paddingRight = '0';
                    element.classList.remove('typewriter-cursor');
                    resolve();
                }, 1000);
            }
        }
        
        type();
    });
}

// Apply quote transition
function applyQuoteTransition(quoteElement, quote, transitionType) {
    // Remove previous transition classes and reset styles
    quoteElement.classList.remove('quote-transition-fade', 'quote-transition-slide', 'quote-transition-scale', 'typewriter-active', 'typewriter-cursor');
    quoteElement.style.borderRight = 'none';
    quoteElement.style.paddingRight = '0';
    quoteElement.style.whiteSpace = 'normal';
    quoteElement.style.overflow = 'visible';
    
    if (transitionType === 'typewriter') {
        quoteElement.classList.add('typewriter-active');
        return typewriterEffect(quoteElement, quote, 30);
    } else {
        quoteElement.textContent = quote;
        quoteElement.classList.add(`quote-transition-${transitionType}`);
        return Promise.resolve();
    }
}

// Get random transition type
function getRandomTransition() {
    return transitionTypes[Math.floor(Math.random() * transitionTypes.length)];
}

// Generate quote based on date
async function generateQuote(useCurrentDate = false) {
    let date;
    let dateIndex;
    
    if (useCurrentDate) {
        date = getCurrentDate();
        dateIndex = getDateIndex(date);
        currentQuoteIndex = dateIndex;
    } else {
        // Cycle through all quotes
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        const daysFromStart = currentQuoteIndex;
        date = new Date(START_DATE);
        date.setDate(date.getDate() + daysFromStart);
        dateIndex = currentQuoteIndex;
    }
    
    const quote = quotes[dateIndex];
    
    const quoteText = document.getElementById('quote');
    const dateDisplay = document.getElementById('dateDisplay');
    
    // Update date display
    dateDisplay.textContent = formatDate(date);
    
    // Fade out current quote
    quoteText.style.opacity = '0';
    
    // Wait for fade out
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Get random transition type
    currentTransitionType = getRandomTransition();
    
    // Set opacity to 1 before applying transition
    quoteText.style.opacity = '1';
    
    // Apply quote transition
    await applyQuoteTransition(quoteText, quote, currentTransitionType);
    
    // Reset styling
    quoteText.style.whiteSpace = 'normal';
    quoteText.style.overflow = 'visible';
    
    // Apply random animation to quote box
    applyAnimation();
    
    // Save to history
    saveToHistory(quote, date);
    
    // Update history display
    displayHistory();
}

// Initialize on page load
function init() {
    // Initialize theme
    initTheme();
    
    // Set initial quote index based on current date
    const currentDate = getCurrentDate();
    currentQuoteIndex = getDateIndex(currentDate);
    
    // Apply random animation on page load (will change on each refresh)
    applyAnimation();
    
    // Get random transition for initial load
    currentTransitionType = getRandomTransition();
    
    // Generate quote for current date (or start date if outside range)
    generateQuote(true);
    
    // Display history
    displayHistory();
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
