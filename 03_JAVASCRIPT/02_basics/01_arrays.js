// array

const myarr=[0,1,2,3,4,5] 
const myheros = ["shaktiman","nagraaj"]

const array= new Array(1,2,3,4)
//console.log(myarr[3])

// array methods

// myarr.push(6)
// myarr.push(7)
//myarr.pop()

//myarr.unshift(9)  // worst bcz if shifts all the values in array (suppose if have a big data so we need to shift all element n operations)

//myarr.shift()

// console.log(myarr.includes(9))
// console.log(myarr.indexOf(9))

// const newarr=myarr.join()   // join convert into string
// console.log(myarr)
// console.log(newarr)
// console.log(typeof newarr)



//slice , splice

console.log("A",myarr);
const myn1=myarr.slice(1,3)  //  slice exclude the last index like 0-3 it includes 0,1,2 indices and excludes 3rd index 
console.log(myn1)

console.log("B",myarr)

const myn2=myarr.splice(1,3) //  same as slice but in includes last index (for interview must learn splice manipuate the original array but slice not ) 
console.log("C",myarr)
console.log(myn2)