const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  message.className = "";
  message.textContent = "";

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (email === "" || password.trim() === "") {
    message.textContent = "!يرجى تعبئة حميع الحقول";
    message.classList.add("error");
    return;
  }

  if (!isValidEmail(email)) {
    message.textContent = "!يرجى إدخال بريد إلكتروني صحيح";
    message.classList.add("error");
    return;
  }

  if (password.length < 8) {
    message.textContent = "!كلمة المرور يجب أن تكون 8 أحرف على الأقل";
    message.classList.add("error");
    return;
  }

  message.textContent = "!تم تسجيل الدخول بنجاح";
  message.classList.add("success");
});

const registerForm = document.getElementById("registerForm");

const fullNameInput = document.getElementById("fullName");
const registerEmailInput = document.getElementById("registerEmail");
const registerPasswordInput = document.getElementById("registerPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");
const registerMessage = document.getElementById("registerMessage");

  registerForm.addEventListener("submit", function(event) {
      event.preventDefault();

      registerMessage.textContent = "";
      registerMessage.className = "";

      const fullName = fullNameInput.value.trim().replace(/\s+/g, " ");
      const registerEmail = registerEmailInput.value.trim();
      const registerPassword = registerPasswordInput.value;
      const confirmPassword = confirmPasswordInput.value;

      if (
          fullName === "" ||
          registerEmail === "" ||
          registerPassword.trim() === "" ||
          confirmPassword.trim() === ""
      ) {
            registerMessage.textContent = "!يرجى تعبئة جميع الحقول";
            registerMessage.classList.add("error");
            return;
        }

        if (/\p{N}/u.test(fullName)) {
        registerMessage.textContent = "!الاسم يجب ألا يحتوي على أرقام";
        registerMessage.classList.add("error");
        return;
}

        if (fullName.length < 3) {
        registerMessage.textContent = "!الاسم يجب أن يتكون من 3 أحرف على الأقل";
        registerMessage.classList.add("error");
        return;
}

        if (!isValidEmail(registerEmail)) {
            registerMessage.textContent = "!يرجى إدخال بريد إلكتروني صحيح";
            registerMessage.classList.add("error");
            return;
        }

        if (registerPassword.length < 8) {
        registerMessage.textContent = "!كلمة المرور يجب أن تكون 8 أحرف على الأقل";
        registerMessage.classList.add("error");
        return;
}
        if (registerPassword !== confirmPassword) {
        registerMessage.textContent = "!كلمتا المرور غير متطابقتين";
        registerMessage.classList.add("error");
        return;
}

        registerMessage.textContent = "!تم إنشاء الحساب بنجاح";
        registerMessage.classList.add("success");
        registerForm.reset();

});