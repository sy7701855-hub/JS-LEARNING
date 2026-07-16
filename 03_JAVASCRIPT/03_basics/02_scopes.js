var c=300
let a = 220
if(true){
    let a=10
const b=20
 var c=30
}
// console.log(a)
// console.log(b)
//console.log(a)

function one(){
    const username="suraj"

    function two(){
        const website="youtube"
        console.log(username);
    }
    //console.log(website)
   // two()
}
//one()

if(true){
    const username= "hitesh"
    if(username==="hitesh"){
        const website = " youtube"
       // console.log(username + website)
    }
    //console.log(website)   // give error not a scope of inner loop condition
}
//console.log(username)



//+++++++++++++++++  interseting  +++++++++++

console.log(addone(5))
function addone(num){
    return num+1
}
//console.log(addone(5))
//addtwo(5)  // addtwo function is declare in varialbe so thats  why it not access before initialization
const addtwo =function(num){  
    return num + 2
}

addtwo(5)