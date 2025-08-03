const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const phoneInput = document.getElementById('phone');
let mains = document.querySelector('.rows');
let l = window.location.href;

if (l.includes("signup.html")) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (!isValidName(nameInput.value)) {
            alert("Name should be at least 3 characters long.");
            return;
        }
        if (!isValidEmail(emailInput.value)) {
            alert("Please enter a valid email address.");
            return;
        }
        if (!isStrongPassword(passwordInput.value)) {
            alert("Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
            return;
        }
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert("Passwords do not match.");
            return;
        }
        if (!isValidPhoneNumber(phoneInput.value)) {
            alert("Please enter a valid phone number.");
            return;
        }

        let names = event.target.name.value;
        let email = event.target.email.value;
        let phone = event.target.phone.value;
        let address = event.target.address.value;
        let password=event.target.password.value;

        let userdata = JSON.parse(localStorage.getItem("userdetail")) ?? [];
        userdata.push({
            "name": names,
            "email": email,
            "phone": phone,
            "address": address,
            "password":password
        });
        localStorage.setItem("userdetail", JSON.stringify(userdata));

        form.submit();
        display();

    });
}

function isValidName(name) {
    return name.trim().length >= 3;
}

function isValidEmail(email) {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isStrongPassword(password) {  

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/;
    return passwordRegex.test(password);
}

function isValidPhoneNumber(phone) {

    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
}

window.addEventListener("load", display = () => {
    let userdata = JSON.parse(localStorage.getItem("userdetail")) ?? [];
    let finalss = "";

    userdata.forEach((element, i) => {
        finalss += `  
            <tr>
                <td>${element.name}</td> 
                <td>${element.email}</td> 
                <td>${element.phone}</td> 
                <td>${element.address}</td> 
                <td>
                    <button onclick="deleteD(${i})">Delete</button>
                    <button class="edit-button" onclick="editRow(${i})">Edit</button>
                </td>
            </tr>`;
    });
    mains.innerHTML = finalss;
});

function deleteD(i) {
    if(confirm("are you sure you want to delete the data")){
    let userdata = JSON.parse(localStorage.getItem("userdetail"));
    userdata.splice(i, 1);
    localStorage.setItem("userdetail", JSON.stringify(userdata));
    display(); // Refresh display after deletion
    }
    else{
        return;
    }
}

if(l.includes('login.html')){
document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;

    // Retrieve user data from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user by email
    let user = users.find(u => u.email === email);

    if (user && user.password === password) {
        // Successful login, redirect to homepage
        window.location.href = 'index.html';
    } else {
        // Display error message
        document.getElementById('error-message').textContent = 'Invalid email or password';
    }
});
}
