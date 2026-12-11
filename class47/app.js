function checkDetails(){
    // var userName= document.getElementById("userName")
    // console.log(userName.value.length);
    // if(!userName.value.length){
    //     alert("username not found");
    //     userName.focus()
    //     userName.style.outline ="1px solid red"
    //     userName.style.borderRadius = "2px"
    //     userName.style.border = "none"
    // }
    var password = document.getElementById("password")
    if(password.value.length < 8){
        // console.log("Enter atlest 8 digits");
        throw "Enter atlest 8 digits"
    }
}

try{
    // aler("Umra")
    prom("Hello")
}catch(err){
    // console.log(err,"Aler is not defined");
}


console.log("Test");

var btn = document.getElementById("btn")
// btn.onclick = checkDetails
// btn.addEventListener("click", checkDetails)

btn.addEventListener("mouseover", function(){
     var password = document.getElementById("password")
    if(password.value.length < 8){
        // console.log("Enter atlest 8 digits");
        throw "Enter atlest 8 digits"
    }
})
