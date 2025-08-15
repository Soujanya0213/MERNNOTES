
//array method

//push()

// let arr = [1,2,3,4,5,6]
// console.log(arr);

// let ans = arr.push(7,"souju",true);
// console.log(arr);
// console.log(ans);

//pop()

// let ans = arr.pop();
// console.log(arr)
// console.log(ans)

// splice

// arr.splice(2,4,"souju",true,8)
// console.log(arr)


// let var and const

//let
// let a;
// a = 10;

// let a = 20;//not possible
// a ="souju"
// console.log(a);

// var

// var b;
// b=10;
// var b = 20;
// b=true
// console.log(b);

// const
// const c = 10;
// const c =20;
// c = "souju"
// console.log(c);


// weekly type
// let a = 10;
// a = "rahul";
// a = true

// dynamically type

// synchronous

// single threaded

// hoisting

// console.log(a);
// let a = 10;
// var b = 20;
// console.log(a);


//FOR-EACH() METHOD

let arr = [2,4,6,8,10];

// arr.forEach(function (item,index){
//     console.log(item*2)
// })

// Map() method
// let newArr = arr.map((item,index)=>{
//     return(`${index}: ${item*2}`)
// })

// console.log(arr) //original array
// console.log(newArr) //new array

// filter() method
let newFilter = arr.filter((item,index)=>{
    if(item > 5){
        console.log(item);
        return true;
    }
    return false;
})
console.log(newFilter);