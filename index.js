document.getElementById('commentForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let comment = document.getElementById('comment').value;

    console.log("Ad:", name);
    console.log("Email:", email);
    console.log("Şərh:", comment);
});