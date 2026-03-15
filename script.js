document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       LOGIN MODAL
    ========================== */
    const loginBtn = document.querySelector(".login-btn");
    const loginModal = document.getElementById("loginModal");
    const closeLogin = document.getElementById("closeLogin");
    const loginSubmit = document.getElementById("loginSubmit");
    const loginMessage = document.getElementById("loginMessage");

    if (loginBtn) {
        loginBtn.addEventListener("click", function (e) {
            e.preventDefault();
            loginModal.style.display = "flex";
        });
    }

    if (closeLogin) {
        closeLogin.addEventListener("click", function () {
            loginModal.style.display = "none";
            loginMessage.textContent = "";
        });
    }

    window.addEventListener("click", function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = "none";
            loginMessage.textContent = "";
        }
    });

    if (loginSubmit) {
        loginSubmit.addEventListener("click", function () {

            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;

            if (email === "" || password === "") {
                loginMessage.style.color = "red";
                loginMessage.textContent = "Please fill all fields!";
                return;
            }

            if (email === "admin@krmu.edu.in" && password === "12345") {
                loginMessage.style.color = "green";
                loginMessage.textContent = "Login Successful!";

                setTimeout(() => {
                    loginModal.style.display = "none";
                    loginMessage.textContent = "";
                }, 1500);

            } else {
                loginMessage.style.color = "red";
                loginMessage.textContent = "Invalid Email or Password!";
            }
        });
    }


    /* =========================
       REGISTRATION MODAL
    ========================== */
    const joinBtn = document.querySelector(".hero-text button");
    const registerModal = document.getElementById("registerModal");
    const closeRegister = document.getElementById("closeRegister");
    const registerSubmit = document.getElementById("registerSubmit");
    const registerMessage = document.getElementById("registerMessage");

    if (joinBtn) {
        joinBtn.addEventListener("click", function () {
            registerModal.style.display = "flex";
        });
    }

    if (closeRegister) {
        closeRegister.addEventListener("click", function () {
            registerModal.style.display = "none";
            registerMessage.textContent = "";
        });
    }

    window.addEventListener("click", function (e) {
        if (e.target === registerModal) {
            registerModal.style.display = "none";
            registerMessage.textContent = "";
        }
    });

    if (registerSubmit) {
        registerSubmit.addEventListener("click", function () {

            const name = document.getElementById("regName").value;
            const email = document.getElementById("regEmail").value;
            const batch = document.getElementById("regBatch").value;
            const course = document.getElementById("regCourse").value;
            const password = document.getElementById("regPassword").value;

            if (name === "" || email === "" || batch === "" || course === "" || password === "") {
                registerMessage.style.color = "red";
                registerMessage.textContent = "Please fill all fields!";
                return;
            }

            registerMessage.style.color = "green";
            registerMessage.textContent = "Registration Successful!";

            setTimeout(() => {
                registerModal.style.display = "none";
                registerMessage.textContent = "";
            }, 1500);
        });
    }

});
