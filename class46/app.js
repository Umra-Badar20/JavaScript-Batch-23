// var employee1 = {
//     name:"Umra",
//     id:1,
//     designation:"MernStack Dev",
//     salary:800000
// }
// var employee2 = {
//     name:"Sana",
//     id:2,
//     designation:"Graphic Designer",
//     salary:500000
// }

function Employee(name, id,designation, salary){
    this.employeeName = name
    this.id = id
    this.designation = designation
    this.salary = salary
}

var employee1= new Employee("Umra", 1, "MernStack Dev", 800000)
var employee2= new Employee("Sana", 2, "MernStack Dev", 500000)
console.log(employee1);
console.log(employee2);

function locationChange(){
    location.href = "https://en.wikipedia.org/"
}
// var newWindow = window.open()
// var content = "<h1>Umra Badar</h1>"
// newWindow.document.write(content)
// newWindow.location.assign("https://www.wikipedia.org/")

var newWindow = window.open("https://www.wikipedia.org/","window 1" , "width=420,height=580,left=700,top=200")