const user = {
    username:"suraj",
    price:"000",

    welcomemessage:function(){
console.log(`${this.username}, welcome to website`)
console.log(this)
    }

}
// user.welcomemessage()
// user.username="hitesh"
// user.welcomemessage()
// console.log(this);


// function chai(){
//     let username= "suraj"
//     console.log(this.username)   // can't use this inside function
// }
// chai()


// const chai=function(){
//     let username= "suraj"
//     console.log(this.username)
// }
// chai()

const chai=() =>{
    let username= "suraj"
    console.log(this)
}


//chai()

// const addtwo=(num1,num2)=>{
//     return num1+num2
// }
// console.log(addtwo(3,3));


// const addtwo=(num1,num2)=> num1+num2 // same as previous (remove parenthesis and return)
// const addtwo=(num1,num2)=> (num1+num2)

const addtwo = (num1,num2)=>({username:"hitesh"})

console.log(addtwo(3,4));
