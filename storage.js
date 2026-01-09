// storage.js - Browser storage utilities

// Theme Customization
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    savePreference('darkMode', isDark);
}

function loadDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.checked = isDark;
    }
}

// Form Auto-Save
function autoSaveForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const formData = {};
            inputs.forEach(inp => {
                formData[inp.name || inp.id] = inp.value;
            });
            localStorage.setItem(`formData_${formId}`, JSON.stringify(formData));
            showSavedNotification();
        });
    });
}

function loadFormData(formId) {
    const data = localStorage.getItem(`formData_${formId}`);
    if (data) {
        const formData = JSON.parse(data);
        Object.keys(formData).forEach(key => {
            const input = document.getElementById(key) || document.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = formData[key];
            }
        });
    }
}

function clearFormData(formId) {
    localStorage.removeItem(`formData_${formId}`);
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
    }
}

function showSavedNotification() {
    let notification = document.getElementById('savedNotification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'savedNotification';
        notification.textContent = 'Saved!';
        notification.style.position = 'fixed';
        notification.style.top = '10px';
        notification.style.right = '10px';
        notification.style.backgroundColor = '#4CAF50';
        notification.style.color = 'white';
        notification.style.padding = '10px';
        notification.style.borderRadius = '5px';
        document.body.appendChild(notification);
    }
    notification.style.display = 'block';
    setTimeout(() => {
        notification.style.display = 'none';
    }, 2000);
}

// Reading Preferences
function setFontSize(size) {
    let fontSize;
    switch(size) {
        case 'small': fontSize = '14px'; break;
        case 'medium': fontSize = '16px'; break;
        case 'large': fontSize = '18px'; break;
        default: fontSize = '16px';
    }
    document.body.style.fontSize = fontSize;
    localStorage.setItem('fontSize', size);
    savePreference('fontSize', size);
}

function loadFontSize() {
    const size = localStorage.getItem('fontSize') || 'medium';
    setFontSize(size);
    const buttons = document.querySelectorAll('.font-size-btn');
    buttons.forEach(btn => {
        if (btn.dataset.size === size) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// General preference functions
function savePreference(key, value) {
    localStorage.setItem(key, value);
}

function loadPreference(key) {
    return localStorage.getItem(key);
}

function clearPreferences() {
    localStorage.clear();
    location.reload();
}

// Apply all on load
window.addEventListener('load', function() {
    loadDarkMode();
    loadFontSize();
    // Load form data if on form pages
    if (document.getElementById('loginForm')) {
        loadFormData('loginForm');
        autoSaveForm('loginForm');
    }
    if (document.getElementById('registerForm')) {
        loadFormData('registerForm');
        autoSaveForm('registerForm');
    }
});