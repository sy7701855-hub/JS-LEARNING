// console.log("s");
// console.log("u");
// console.log("r");
// console.log("a");
// console.log("j");


function myname(){  
console.log("s");
console.log("u");
console.log("r");
console.log("a");
console.log("j");
}

//myname()
// function addtwonumber(number1, number2){
//     console.log(number1+number2)
// }

function addtwonumber(number1, number2){
    // let result = number1+number2
    // return result
    return number1+number2
}
// addtwonumber(4,7)

const result=addtwonumber(3,5)
//console.log("Result: ",result);

function loginusermessage(username){
    if(username===undefined){
        console.log("please enter a username");
        return
    }
    return `${username} just logged in`
}
// console.log(loginusermessage("suraj"))
// // console.log(loginusermessage(""))
// console.log(loginusermessage())

function calculatecartprice(val1,val2,...num1){   //  ... rest or spread operator depend on use
return num1
}
//console.log(calculatecartprice(200,900,494));  // 200 in val1  900 in val 2  other values will present in that array


const user={
    username:"suraj",
    price:199
}

function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`)
}
//handleobject(user)

const mynewarray = [200,400,244,583]

function returnsecondvalue(getarray){
    return getarray[1]
}
//console.log(returnsecondvalue(mynewarray))
console.log(returnsecondvalue([200,400,244,583]))