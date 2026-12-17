// localStorage.setItem("name","Umra")
// localStorage.setItem("email","umra@gmail.com")
// localStorage.setItem("name","Abc")
// localStorage.setItem("title","Dummy Title")
// localStorage.setItem("desc","Dummy Desc")
// localStorage.removeItem("name")
// console.log("Localstorage Data:",localStorage.getItem("image"));
// // localStorage.clear()
// var localEmail = localStorage.getItem("email")
// console.log(localEmail);
// document.write(localEmail)
// document.getElementById("heading").innerHTML =localStorage.getItem("desc")



// var obj = {
//     name: "Umra",
//     email:"umra@gmail.com",
//     password:"12345"
// }
// localStorage.setItem("Data",JSON.stringify(obj))
// var localData = localStorage.getItem("Data")
// console.log(localData);
// console.log(JSON.parse(localData).name);
// console.log(obj);


function submit(){
    let userName = document.getElementById("name")
    let pass = document.getElementById("pass")
    let storage= JSON.parse(localStorage.getItem("data"))
    console.log(storage);
    if(!storage){
        storage=[]
    }
    let data={
        userName : userName.value,
        pass : pass.value
    }
    storage.push(data)
    console.log(storage);
    localStorage.setItem("data",JSON.stringify(storage))
}