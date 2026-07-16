// singleton
//Object.create


// object literals


const mysym=Symbol("key1")
const jsuser={
    name:"suraj",
    "full name":"suraj yadav",
    [mysym]: "mykey1", // this how a symbol used in object
    age : 18,
    location:"delhi",
    email:"sychalbkl@.com",
    isLoggedIn:false,
    lastlogindays:["monday","saturday"]
}
// console.log(jsuser.email)
// console.log(jsuser["email"])
// console.log(jsuser["full name"]) // if we try to access directly like email by using  jsuser.full name  it through error thats why use here square brackets

//console.log(jsuser[mysym]) // symbol ccess by object


jsuser.email="suraj@123.com"
//Object.freeze(jsuser)
jsuser.email="sy7701323@gamil.com"
//console.log(jsuser)


jsuser.greeting=function(){
    console.log("hello js user");
}
jsuser.greeting2=function(){
    console.log(`hello js user,${this.name}`)
}
console.log(jsuser.greeting())
console.log(jsuser.greeting2())