const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

setInterval(() => {

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");

},3000);

document.getElementById("topBtn").onclick = function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
};

window.addEventListener("load", function(){

    setTimeout(function(){

        document.getElementById("loader").style.display = "none";

    },1500);

});

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    fetch("http://localhost:3000/contact", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            phone,
            message
        })

    })
    .then(res => res.json())
    .then(data => {

        alert(data.message);

    });

});

function editInquiry(id, name, email, phone, message) {

    const newName = prompt("Name", name);
    const newEmail = prompt("Email", email);
    const newPhone = prompt("Phone", phone);
    const newMessage = prompt("Message", message);

    fetch(`http://localhost:3000/update/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: newName,
            email: newEmail,
            phone: newPhone,
            message: newMessage
        })
    }).then(() => {
        loadData(); // table refresh
    });
}