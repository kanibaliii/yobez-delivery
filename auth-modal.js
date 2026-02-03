// YoBeZ Authentication System

// Create modal HTML
function initAuthModal() {
    if (document.getElementById('auth-modal')) return;
    
    const modalHTML = `
    <div id="auth-modal" class="auth-modal">
        <div class="auth-modal-content">
            <button class="auth-modal-close" onclick="closeAuthModal()">&times;</button>
            
            <div id="login-form" class="auth-form" style="display:none;">
                <h2>התחברות</h2>
                
                <div class="social-login">
                    <button onclick="loginWithGoogle()" class="social-btn google">
                        <span>🔵</span> התחברות עם Google
                    </button>
                    <button onclick="loginWithFacebook()" class="social-btn facebook">
                        <span>👥</span> התחברות עם Facebook
                    </button>
                </div>
                
                <div class="divider">או</div>
                
                <input type="email" id="login-email" placeholder="אימייל" class="auth-input">
                <input type="password" id="login-password" placeholder="סיסמה" class="auth-input">
                
                <button onclick="handleEmailLogin()" class="auth-btn">התחברות</button>
                
                <p class="auth-toggle">אין לך חשבון? <a href="#" onclick="switchToRegister(event)">הרשם עכשיו</a></p>
            </div>
            
            <div id="register-form" class="auth-form" style="display:none;">
                <h2>הרשמה</h2>
                
                <div class="social-login">
                    <button onclick="registerWithGoogle()" class="social-btn google">
                        <span>🔵</span> הרשמה עם Google
                    </button>
                    <button onclick="registerWithFacebook()" class="social-btn facebook">
                        <span>👥</span> הרשמה עם Facebook
                    </button>
                </div>
                
                <div class="divider">או</div>
                
                <input type="text" id="register-name" placeholder="שם מלא" class="auth-input">
                <input type="email" id="register-email" placeholder="אימייל" class="auth-input">
                <input type="password" id="register-password" placeholder="סיסמה" class="auth-input">
                <input type="password" id="register-confirm" placeholder="אימות סיסמה" class="auth-input">
                
                <button onclick="handleEmailRegister()" class="auth-btn">הרשם</button>
                
                <p class="auth-toggle">כבר יש לך חשבון? <a href="#" onclick="switchToLogin(event)">התחבר</a></p>
            </div>
            
            <div id="phone-form" class="auth-form" style="display:none;">
                <h2>התחברות דרך טלפון</h2>
                
                <input type="tel" id="phone-number" placeholder="מספר טלפון" class="auth-input">
                <button onclick="sendOTP()" class="auth-btn">שלח קוד</button>
                
                <div id="otp-section" style="display:none; margin-top:20px;">
                    <input type="text" id="otp-code" placeholder="הזן קוד OTP" class="auth-input" maxlength="6">
                    <button onclick="verifyOTP()" class="auth-btn">אימות</button>
                </div>
                
                <p class="auth-toggle"><a href="#" onclick="switchToLogin(event)">חזור להתחברות</a></p>
            </div>
        </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initAuthModal);

// Open auth modal
function openAuthModal(mode = 'login', userType = 'customer') {
    initAuthModal();
    const modal = document.getElementById('auth-modal');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const phoneForm = document.getElementById('phone-form');
    
    loginForm.style.display = 'none';
    registerForm.style.display = 'none';
    phoneForm.style.display = 'none';
    
    if (mode === 'login') {
        loginForm.style.display = 'block';
    } else if (mode === 'register') {
        registerForm.style.display = 'block';
    } else if (mode === 'phone') {
        phoneForm.style.display = 'block';
    }
    
    modal.style.display = 'flex';
    localStorage.setItem('userType', userType);
}

// Close modal
function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.style.display = 'none';
}

// Switch between forms
function switchToLogin(e) {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('phone-form').style.display = 'none';
}

function switchToRegister(e) {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('phone-form').style.display = 'none';
}

function switchToPhone(e) {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('phone-form').style.display = 'block';
}

// Email Login
function handleEmailLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        alert('אנא מלא את כל השדות');
        return;
    }
    
    // Store user session
    const user = {
        id: Math.random().toString(36).substr(2, 9),
        email: email,
        name: email.split('@')[0],
        type: localStorage.getItem('userType') || 'customer',
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('yobez_user', JSON.stringify(user));
    localStorage.setItem('yobez_token', 'token_' + Math.random().toString(36).substr(2, 9));
    
    alert('התחברת בהצלחה!');
    closeAuthModal();
    updateUserUI();
}

// Email Register
function handleEmailRegister() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    
    if (!name || !email || !password || !confirm) {
        alert('אנא מלא את כל השדות');
        return;
    }
    
    if (password !== confirm) {
        alert('הסיסמאות לא תואמות');
        return;
    }
    
    // Store user
    const user = {
        id: Math.random().toString(36).substr(2, 9),
        email: email,
        name: name,
        type: localStorage.getItem('userType') || 'customer',
        registrationTime: new Date().toISOString()
    };
    
    localStorage.setItem('yobez_user', JSON.stringify(user));
    localStorage.setItem('yobez_token', 'token_' + Math.random().toString(36).substr(2, 9));
    
    alert('נרשמת בהצלחה!');
    closeAuthModal();
    updateUserUI();
}

// Google Login
function loginWithGoogle() {
    alert('Google Login - יתחבר לחשבון Google שלך');
    
    const user = {
        id: 'google_' + Math.random().toString(36).substr(2, 9),
        email: 'user@gmail.com',
        name: 'Google User',
        type: localStorage.getItem('userType') || 'customer',
        provider: 'google'
    };
    
    localStorage.setItem('yobez_user', JSON.stringify(user));
    localStorage.setItem('yobez_token', 'token_' + Math.random().toString(36).substr(2, 9));
    
    closeAuthModal();
    updateUserUI();
}

// Google Register
function registerWithGoogle() {
    alert('Google Registration - ייצור חשבון חדש דרך Google');
    loginWithGoogle();
}

// Facebook Login
function loginWithFacebook() {
    alert('Facebook Login - יתחבר לחשבון Facebook שלך');
    
    const user = {
        id: 'facebook_' + Math.random().toString(36).substr(2, 9),
        email: 'user@facebook.com',
        name: 'Facebook User',
        type: localStorage.getItem('userType') || 'customer',
        provider: 'facebook'
    };
    
    localStorage.setItem('yobez_user', JSON.stringify(user));
    localStorage.setItem('yobez_token', 'token_' + Math.random().toString(36).substr(2, 9));
    
    closeAuthModal();
    updateUserUI();
}

// Facebook Register
function registerWithFacebook() {
    alert('Facebook Registration - ייצור חשבון חדש דרך Facebook');
    loginWithFacebook();
}

// Phone OTP
function sendOTP() {
    const phone = document.getElementById('phone-number').value;
    
    if (!phone) {
        alert('אנא הזן מספר טלפון');
        return;
    }
    
    alert('קוד OTP נשלח ל: ' + phone);
    document.getElementById('otp-section').style.display = 'block';
}

function verifyOTP() {
    const otp = document.getElementById('otp-code').value;
    const phone = document.getElementById('phone-number').value;
    
    if (!otp || otp.length !== 6) {
        alert('אנא הזן קוד OTP בן 6 ספרות');
        return;
    }
    
    const user = {
        id: 'phone_' + Math.random().toString(36).substr(2, 9),
        phone: phone,
        name: 'Phone User',
        type: localStorage.getItem('userType') || 'customer',
        provider: 'phone'
    };
    
    localStorage.setItem('yobez_user', JSON.stringify(user));
    localStorage.setItem('yobez_token', 'token_' + Math.random().toString(36).substr(2, 9));
    
    alert('התחברת בהצלחה!');
    closeAuthModal();
    updateUserUI();
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('yobez_user');
    return userStr ? JSON.parse(userStr) : null;
}

// Check if user is logged in
function isLoggedIn() {
    return !!localStorage.getItem('yobez_token');
}

// Logout
function logout() {
    localStorage.removeItem('yobez_user');
    localStorage.removeItem('yobez_token');
    alert('התנתקת בהצלחה');
    updateUserUI();
}

// Update UI based on login state
function updateUserUI() {
    const user = getCurrentUser();
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const userInfo = document.getElementById('user-info');
    
    if (loginBtn) {
        loginBtn.style.display = user ? 'none' : 'inline-block';
    }
    if (registerBtn) {
        registerBtn.style.display = user ? 'none' : 'inline-block';
    }
    if (userInfo) {
        if (user) {
            userInfo.innerHTML = `
                <span>ברוך הבא, ${user.name}!</span>
                <button onclick="logout()" class="logout-btn">התנתק</button>
            `;
            userInfo.style.display = 'block';
        } else {
            userInfo.style.display = 'none';
        }
    }
}

// Initialize on page load
window.addEventListener('load', updateUserUI);

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('auth-modal');
    if (modal && event.target === modal) {
        closeAuthModal();
    }
});
