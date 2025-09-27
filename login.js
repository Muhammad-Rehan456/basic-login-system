let loginForm = document.querySelector("#loginForm");



function showLoginData(){
    
    let username = document.querySelector("#email-login").value.trim();
    let pass = document.querySelector("#password-login").value.trim();
    let localData = JSON.parse(localStorage.getItem("items")) || [];

 if(localData.length === 0){
    alert("No user found! Please sign up first.!");
    window.location.href = "signup.html";
    return;
 };
 let users  = localData.find(function(user){
    return user.email === username && user.password === pass;
 });

 if(users){
    alert("login successful.." + users.fullname);
    window.location.href = "dashboard.html"
 }else {
    alert("Invalid email or password ❌");
  }
    



}

if(loginForm){
    loginForm.addEventListener("submit",function(a){
    a.preventDefault();
    showLoginData();
    
})
};


let showPass = document.querySelector("#show-password-login");

let flagLogin = true;
let pass = document.querySelector("#password-login");

showPass.addEventListener("click",function(){
   if(flagLogin){
      pass.setAttribute("type","text");
      flagLogin = false
      
   }else{
      pass.setAttribute("type","password");
      flagLogin = true;
   }
})



