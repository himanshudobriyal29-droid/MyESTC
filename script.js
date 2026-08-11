const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})
const passwordToggles = document.querySelectorAll('.password-toggle');

passwordToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const passwordInput = toggle.previousElementSibling;

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggle.classList.remove('bxs-lock-alt');
            toggle.classList.add('bxs-show');
        } else {
            passwordInput.type = 'password';
            toggle.classList.remove('bxs-show');
            toggle.classList.add('bxs-lock-alt');
        }
    });
});