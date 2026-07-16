//const tinderuser= new Object()
const tinderuser= {}
tinderuser.id="12345"
tinderuser.name="suraj"
tinderuser.isloggedin=false

//console.log(tinderuser);

const regularuser={
email:"sy770@gamil.com",
fullname:{
    userfullname:{
        firstname:"suraj",
        lastname:"yadav"
    }
}
}
//console.log(regularuser.fullname.userfullname.firstname)

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}

//const obj3={obj1,obj2}
//const obj3 = Object.assign(obj1,obj2)
// with amd without {}  give same result
//const obj3 = Object.assign({},obj1,obj2)


const obj3={...obj1,...obj2} //... this is called spread operator which spread and combine

//console.log(obj3)

const user = [
    {
        id:1,
        email:"sur@gmail.com",
    },
    {
        id:1,
        email:"sur@gmail.com",
    },
    {
        id:1,
        email:"sur@gmail.com",
    },
]

user[1].email
//console.log(tinderuser);

// console.log(Object.keys(tinderuser))
// console.log(Object.values(tinderuser))
// console.log(Object.entries(tinderuser))

// console.log(tinderuser.hasOwnProperty('islogged'));


const course = {
    coursename :"jshindi",
    price:"008",
    courseinstructor: "hitesh"

}
const {courseinstructor}=course
const {price}=course
console.log(courseinstructor);
console.log(price);

// {
//     "name":"hitesh",
//     "coursename ":"jshindi",
//     "price": "free"


// }


[
    {},
    {},
    {},


]