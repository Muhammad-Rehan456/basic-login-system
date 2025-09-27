let logoutBtn = document.querySelector(".logout-btn");
let welcomeName = document.querySelector("#welcome-msg");


function logoutFunction (){
    window.location.href = "index.html";


};
let localData = JSON.parse(localStorage.getItem("items")) || [];

let users = localData.map(function(u){
    welcomeName.textContent = u.fullname;
    
});



logoutBtn.addEventListener("click",logoutFunction);