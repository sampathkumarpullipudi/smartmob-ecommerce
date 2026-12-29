
// ==================================
// SMARTMOB - AUTHENTICATION
// SIGNUP, LOGIN AND PASSWORD VISIBILITY
// ==================================

// Safely get registered users
// SMARTMOB - PASSWORD HASHING

async function hashPassword(password, salt) {

    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const hash = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: new Uint8Array(salt),
            iterations: 600000,
            hash: "SHA-256"
        },
        key,
        256
    );

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}

async function createPasswordRecord(password) {

    const salt = Array.from(
        crypto.getRandomValues(new Uint8Array(16))
    );

    const passwordHash = await hashPassword(password, salt);

    return {
        salt,
        passwordHash
    };

}
function getUsers() {
    try {
        const users = JSON.parse(localStorage.getItem("users"));
        return Array.isArray(users) ? users : [];
    } catch (error) {
        return [];
    }
}


// ==================================
// SIGNUP FUNCTIONALITY
// ==================================

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("signup-name").value.trim();
        const email = document.getElementById("signup-email").value.trim().toLowerCase();
        const password = document.getElementById("signup-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const message = document.getElementById("signup-message");

        message.textContent = "";
        message.style.color = "red";

        if (!name || !email || !password || !confirmPassword) {
            message.textContent = "Please fill in all fields.";
            return;
        }

        if (password.length < 6) {
            message.textContent = "Password must contain at least 6 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        let users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Email already registered!";
            return;
        }

        let passwordRecord;

try {

    passwordRecord = await createPasswordRecord(password);

} catch (error) {

    message.textContent = "Unable to process password.";
    return;

}

// Recheck existing users after hashing

users = getUsers();

if (users.some(user => user.email === email)) {

    message.textContent = "Email already registered!";
    return;

}

users.push({
    name: name,
    email: email,
    ...passwordRecord
});

        localStorage.setItem("users", JSON.stringify(users));

        message.style.color = "green";
        message.textContent = "Registration successful!";

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}


// ==================================
// LOGIN FUNCTIONALITY
// ==================================

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;
        const message = document.getElementById("login-message");

        message.textContent = "";
        message.style.color = "red";

        const users = getUsers();

        let validUser = users.find(user => user.email === email);

try {

    if (validUser) {

        if (validUser.passwordHash && validUser.salt) {

            const enteredHash = await hashPassword(
                password,
                validUser.salt
            );

            if (enteredHash !== validUser.passwordHash) {

                validUser = null;

            }

        } else if (validUser.password === password) {

            // Upgrade existing accounts after successful login

            const passwordRecord =
                await createPasswordRecord(password);

            Object.assign(validUser, passwordRecord);

            delete validUser.password;

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

        } else {

            validUser = null;

        }

    }

} catch (error) {

    message.textContent = "Unable to verify password.";
    return;

}

        if (validUser) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                name: validUser.name,
                email: validUser.email
            }));

            alert("Login successful!");

            const params = new URLSearchParams(
    window.location.search
);

const returnPage =
    params.get("returnTo") ||
    sessionStorage.getItem("smartmobReturnPage");

sessionStorage.removeItem("smartmobReturnPage");

let destination = "index.html";

if (returnPage) {

    try {

        const target = new URL(
            returnPage,
            window.location.href
        );

        const allowedPages = [
    "./",
    "index.html",
    "products.html",
    "product-details.html",
    "wishlist.html",
    "checkout.html",
    "products",
    "product-details",
    "wishlist",
    "checkout"
].map(page =>
    new URL(page, window.location.href).pathname
);

        if (
            target.origin === window.location.origin &&
            allowedPages.includes(target.pathname)
        ) {

            destination = target.href;

        }

    } catch (error) {

        destination = "index.html";

    }

}

window.location.href = destination;

return;

        } else {

            message.textContent = "Invalid email or password!";

        }

    });

}


document.querySelectorAll(".toggle-password")
    .forEach(button => {

        button.addEventListener("click", function() {

            const targetId = this.dataset.target;

            const passwordInput =
                document.getElementById(targetId);

            if (!passwordInput) return;

            const isHidden =
                passwordInput.type === "password";

            passwordInput.type =
                isHidden ? "text" : "password";

            this.textContent =
                isHidden ? "Hide" : "Show";

            this.setAttribute(
                "aria-label",
                (isHidden ? "Hide " : "Show ") +
                (targetId === "confirm-password"
                    ? "confirmation password"
                    : "password")
            );

        });

    });
