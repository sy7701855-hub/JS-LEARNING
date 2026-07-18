const coding = ["js","ruby","java","python","cpp"]

// const values=coding.forEach((item)=>{
// console.log(item);
// return item
// })

// console.log(values);


const mynums=[1,2,3,4,5,6,7,8,9,10]

//const newnums=mynums.filter((num)=> {
 // return  num > 4} )  // without return it gives empty result { braces are scope inside this return mandatory}

const newnums=[]

mynums.forEach((nums)=>{
    if(nums>4){
        newnums.push(nums)
    }
})

console.log(newnums)