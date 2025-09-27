let isCorrect = true;
let form = document.querySelector("#signupForm");
let fullName = document.querySelector("#fullname");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirm_password = document.querySelector("#confirm-password");
// errors here 
let nameError = document.querySelector("#fullname-error");
let emailError = document.querySelector("#email-error");
let passwordError = document.querySelector("#password-error");
let confirmPasswordError = document.querySelector("#confirm-error");

let passwordIcon = document.querySelector("#show-password");
let flag = true;
passwordIcon.addEventListener("click",function(){
    if(flag){
        password.setAttribute("type","text");
        flag = false;
    }else{
        password.setAttribute("type","password");
        flag = true;

    }
});

let confirmPasswordIcon = document.querySelector("#show-confirm-password");
let confirmlFlag = true;

confirmPasswordIcon.addEventListener("click",function(){
    if(confirmlFlag){
        confirm_password.setAttribute("type","text");
        confirmlFlag = false;

    }else{
        confirm_password.setAttribute("type","password");
        confirmlFlag = true;
    }
})





// regexes 

let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;



// show error of name 
function showNameError(text,errorContent){
    text.textContent = errorContent;
    text.style.color = "red";
    text.style.display = "block"


}

// remove error of name 

function removeNameError(text){
    text.textContent = "";
    text.style.display = "none";

};
// function for check name 
function checkName(name){
    let realName = name.value.trim();
    if(realName === ""){
        showNameError(nameError,"please enter the name!");
        isCorrect = false

    }else if(realName.length < 4){
        showNameError(nameError,"name should be at least 4 characters!");
        isCorrect = false;
        
    }else if(realName.length > 20){
        showNameError(nameError,"name should be under 20 characters!");
        isCorrect = false;
    }else{
        removeNameError(nameError);;
        
    };

};

// function for checking email 

function checkEmail(emailValue){

    if(!emailRegex.test(emailValue)){
        showNameError(emailError,"please enter valid email");
        isCorrect = false;
    }else{
        removeNameError(emailError);
        
    }
};

// function for checking password 
function checkPassword(passValue){
    if(!passwordRegex.test(passValue)){
        showNameError(passwordError,"please enter strong password");
        isCorrect = false;
    }else if(passValue === ""){
        showNameError(passwordError,"password is empty!");
        isCorrect = false;
    }else{
        removeNameError(passwordError);
      
    }
};

// function for confirm password 
function checkConfirmPassword(confirmValue){
    if(password.value !== confirmValue){
        showNameError(confirmPasswordError,"password not match!");
        isCorrect = false;
    }else{
        removeNameError(confirmPasswordError);
       
    }
}





if(form){
    form.addEventListener("submit",function(e){
    e.preventDefault();
    isCorrect =true;
     checkName(fullName);
     checkEmail(email.value);
     checkPassword(password.value);
     checkConfirmPassword(confirm_password.value);
     if(isCorrect){
        let userData = {
  fullname: fullName.value.trim(),
  email: email.value.trim(),
  password: password.value.trim()
};
let localData = JSON.parse(localStorage.getItem("items")) || [];
// check email for duplicate 
let duplicate = localData.find(function(u){
    return u.email === userData.email;
});

if(duplicate){
    alert("Email already registered! Please login.");
    window.location.href = "index.html"
    return;
}
// push to local storage 
localData.push(userData);
localStorage.setItem("items",JSON.stringify(localData));


alert("registered✅");
    window.location.href = "index.html";
};


    


});

};







