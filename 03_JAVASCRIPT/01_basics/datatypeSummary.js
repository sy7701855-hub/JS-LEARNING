// primitive datatypes (they are call by value  havn't refrence)

// 7 types : string,Number,Boolean,null,undefined,symbol(it is used for making value unique),BigInt

const score=100
const scorevalue=100.3

const isloggedin=false
const outsidetemp=null
let useremail;

const id=Symbol('123')
const anotherId=Symbol('123')

//console.log(id===anotherId)

const bigNUmber=7923283473299382284n

// Refrence (non primitive)

//array,objects,functions

const heros=["shaktiman","nagraj","doga"];
let myobj={
    name:"suraj",
    age : 22,
}

const myfunction=function(){
//console.log("Hello world");

}

//console.log(typeof bigNumber)
 // link to study
 // https://262.ecma-international.org/5.1/#sec-11.4.3 


 // stack memory(primitive), heap(Non primitive)

 let myyoutubename="team army"

 let anothername=myyoutubename
 anothername="chaicode"

// console.log(myyoutubename);

//  console.log(anothername)

 let user1={
    email:"user@google.com",
    upi:"upi1322"
 }
 let user2=user1
 
 user2.email="surj@234.com"
 console.log(user1.email);
 console.log(user2.email);
 