// var plan1 = {
//     name: "Basic",
//     price: 3.99,
//     space: 100,
//     transfer: 1000,
//     pages: 10
// };
// console.log(Object.values(plan1));
// console.log(Object.keys(plan1));


function Student(id, name, email, course) {
    this.id = id
    this.studentName = name
    this.email = email
    this.course = course
    // this.greet= function(){
    //     console.log(`Welcome ${this.studentName}!`);       
    // }
}
Student.prototype.greet = function () {
    console.log(`Welcome ${this.studentName}!`);
}


var Umra = new Student(1, "Umra", "umra@gmail.com", "WMA")
var Eraj = new Student(2, "Eraj", "Eraj@gmail.com", "WMA")
// console.log("greet" in Umra);
// console.log(Umra.hasOwnProperty("greet"));// false for prototypes
// console.log(Umra.hasOwnProperty("id"));
console.log(Umra.hasOwnProperty("hasOwnProperty"));
console.log("toString" in Umra);

console.log(Umra);
// console.log(Eraj);
// Umra.greet()
// Eraj.greet()
// // Student.greet()
// var arr = ["Umra"]
// console.log(arr);
