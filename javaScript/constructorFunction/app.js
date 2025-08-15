
// constructor function

// function Person(){
//     this.name = "Souju";
//     this.favColor = "white";
//     this.age = 19;
// }

// let user = new Person();
// console.log(user);

// custom constructor function
function Person(naam,Color,umar){
    this.name = naam;
    this.favColor = Color;
    this.age = umar;
}

let user = new Person("souju","white",19);
console.log(user);
