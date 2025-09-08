let form = document.getElementById('registerForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    let password = document.getElementById('password').value;

    if (password.length > 5) {
        console.log("İcazə verildi");
    } else {
        console.log("Giriş qadağandır");
    }
});