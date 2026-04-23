document.addEventListener("DOMContentLoaded", () => {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const forms = document.querySelectorAll(".form");
    const passToggles = document.querySelectorAll(".pass-toggle");
    const strengthSegments = document.querySelectorAll(".strength-segment");
    const strengthLabel = document.querySelector(".strength-label");
    const registerPassword = document.getElementById("registerPassword");
    const acceptTerms = document.getElementById("acceptTerms");
    
    const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const showError = (input, errorEl, msg) => {
        input.closest(".input-float").classList.add("error");
        errorEl.textContent = msg;
        errorEl.classList.add("show");
    };
    const clearError = (input, errorEl) => {
        input.closest(".input-float").classList.remove("error");
        errorEl.textContent = "";
        errorEl.classList.remove("show");
    };
    const clearAllErrors = () => {
        document.querySelectorAll(".input-float").forEach(e => e.classList.remove("error"));
        document.querySelectorAll(".error-text").forEach(e => {
            e.textContent = "";
            e.classList.remove("show");
        });
    };

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            forms.forEach(form => form.classList.remove("active"));
            document.getElementById(btn.dataset.tab + "Form").classList.add("active");
            clearAllErrors();
        });
    });

    passToggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            const input = document.getElementById(toggle.dataset.target);
            input.type = input.type === "password" ? "text" : "password";
            toggle.innerHTML = input.type === "password" ? "<i class=\"fas fa-eye\"><\/i>" : "<i class=\"fas fa-eye-slash\"><\/i>";
        });
    });

    registerPassword.addEventListener("input", () => {
        const pwd = registerPassword.value;
        const strength = (() => {
            if (!pwd) return { level: 0, text: "Password Strength", color: "rgba(255,255,255,0.4)" };
            let score = 0;
            if (pwd.length >= 8) score++;
            if (pwd.length >= 12) score++;
            if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
            if (/\d/.test(pwd)) score++;
            if (/[!@#$%^&*()_+\-=\[\]{};:"\\|,.<>\/?]/.test(pwd)) score++;
            if (score <= 1) return { level: 1, text: "Weak", color: "#ef4444" };
            if (score <= 2) return { level: 2, text: "Fair", color: "#f59e0b" };
            if (score <= 3) return { level: 3, text: "Good", color: "#84cc16" };
            return { level: 4, text: "Strong", color: "#10b981" };
        })();
        strengthSegments.forEach((seg, i) => {
            seg.classList.toggle("active", i < strength.level);
        });
        strengthLabel.textContent = strength.text;
        strengthLabel.style.color = strength.color;
    });

    const loginForm = document.getElementById("loginForm");
    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");
    const loginEmailError = document.getElementById("loginEmailError");
    const loginPasswordError = document.getElementById("loginPasswordError");

    loginEmail.addEventListener("input", () => {
        if (!loginEmail.value) {
            showError(loginEmail, loginEmailError, "Email is required");
        } else if (!validateEmail(loginEmail.value)) {
            showError(loginEmail, loginEmailError, "Enter a valid email");
        } else {
            clearError(loginEmail, loginEmailError);
        }
    });

    loginPassword.addEventListener("input", () => {
        if (loginPassword.value) {
            clearError(loginPassword, loginPasswordError);
        }
    });

    loginForm.addEventListener("submit", e => {
        e.preventDefault();
        let valid = true;
        if (!loginEmail.value) {
            showError(loginEmail, loginEmailError, "Email is required");
            valid = false;
        } else if (!validateEmail(loginEmail.value)) {
            showError(loginEmail, loginEmailError, "Enter a valid email");
            valid = false;
        }
        if (!loginPassword.value) {
            showError(loginPassword, loginPasswordError, "Password is required");
            valid = false;
        }
        if (valid) {
            const btn = loginForm.querySelector(".btn-primary");
            btn.innerHTML = "<i class=\"fas fa-spinner fa-spin\"><\/i> Signing In...";
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = "<span>Sign In<\/span><i class=\"fas fa-arrow-right\"><\/i>";
                btn.disabled = false;
                alert("Login successful!");
            }, 1500);
        }
    });

    const registerForm = document.getElementById("registerForm");
    const registerName = document.getElementById("registerName");
    const registerEmail = document.getElementById("registerEmail");
    const registerConfirmPassword = document.getElementById("registerConfirmPassword");
    const registerNameError = document.getElementById("registerNameError");
    const registerEmailError = document.getElementById("registerEmailError");
    const registerPasswordError = document.getElementById("registerPasswordError");
    const registerConfirmPasswordError = document.getElementById("registerConfirmPasswordError");
    const successOverlay = document.getElementById("successOverlay");

    registerName.addEventListener("input", () => {
        if (!registerName.value.trim()) {
            showError(registerName, registerNameError, "Full name is required");
        } else if (registerName.value.trim().length < 2) {
            showError(registerName, registerNameError, "Name must be 2+ characters");
        } else {
            clearError(registerName, registerNameError);
        }
    });

    registerEmail.addEventListener("input", () => {
        if (!registerEmail.value) {
            showError(registerEmail, registerEmailError, "Email is required");
        } else if (!validateEmail(registerEmail.value)) {
            showError(registerEmail, registerEmailError, "Enter a valid email");
        } else {
            clearError(registerEmail, registerEmailError);
        }
    });

    registerPassword.addEventListener("input", () => {
        if (!registerPassword.value) {
            showError(registerPassword, registerPasswordError, "Password is required");
        } else if (registerPassword.value.length < 8) {
            showError(registerPassword, registerPasswordError, "Minimum 8 characters");
        } else {
            clearError(registerPassword, registerPasswordError);
        }
    });

    registerConfirmPassword.addEventListener("input", () => {
        if (!registerConfirmPassword.value) {
            showError(registerConfirmPassword, registerConfirmPasswordError, "Confirm password");
        } else if (registerConfirmPassword.value !== registerPassword.value) {
            showError(registerConfirmPassword, registerConfirmPasswordError, "Passwords do not match");
        } else {
            clearError(registerConfirmPassword, registerConfirmPasswordError);
        }
    });

    registerForm.addEventListener("submit", e => {
        e.preventDefault();
        let valid = true;
        if (!registerName.value.trim()) {
            showError(registerName, registerNameError, "Full name is required");
            valid = false;
        } else if (registerName.value.trim().length < 2) {
            showError(registerName, registerNameError, "Name must be 2+ characters");
            valid = false;
        }
        if (!registerEmail.value) {
            showError(registerEmail, registerEmailError, "Email is required");
            valid = false;
        } else if (!validateEmail(registerEmail.value)) {
            showError(registerEmail, registerEmailError, "Enter a valid email");
            valid = false;
        }
        if (!registerPassword.value) {
            showError(registerPassword, registerPasswordError, "Password is required");
            valid = false;
        } else if (registerPassword.value.length < 8) {
            showError(registerPassword, registerPasswordError, "Minimum 8 characters");
            valid = false;
        }
        if (!registerConfirmPassword.value) {
            showError(registerConfirmPassword, registerConfirmPasswordError, "Confirm password");
            valid = false;
        } else if (registerConfirmPassword.value !== registerPassword.value) {
            showError(registerConfirmPassword, registerConfirmPasswordError, "Passwords do not match");
            valid = false;
        }
        if (!acceptTerms.checked) {
            alert("Please accept Terms & Privacy Policy");
            valid = false;
        }
        if (valid) {
            const btn = registerForm.querySelector(".btn-primary");
            btn.innerHTML = "<i class=\"fas fa-spinner fa-spin\"><\/i> Creating...";
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = "<span>Create Account<\/span><i class=\"fas fa-sparkles\"><\/i>";
                btn.disabled = false;
                successOverlay.classList.add("show");
                registerForm.reset();
                strengthSegments.forEach(s => s.classList.remove("active"));
                strengthLabel.textContent = "Password Strength";
                strengthLabel.style.color = "rgba(255,255,255,0.4)";
                setTimeout(() => successOverlay.classList.remove("show"), 3000);
            }, 1500);
        }
    });

    document.querySelectorAll(".btn-social").forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            btn.innerHTML = "<i class=\"fas fa-spinner fa-spin\"><\/i>";
            btn.disabled = true;
            setTimeout(() => {
                alert("Social login demo");
                btn.disabled = false;
                location.reload();
            }, 1000);
        });
    });

    const forgotBtn = document.querySelector(".link-forgot");
    if (forgotBtn) {
        forgotBtn.addEventListener("click", e => {
            e.preventDefault();
            alert("Password reset flow demo");
        });
    }

    document.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            const activeForm = document.querySelector(".form.active");
            if (activeForm) activeForm.querySelector(".btn-primary").click();
        }
    });
});
