

const mynums=[1,2,3]

// const mytotal = mynums.reduce(function(accumulator,currval){
//     console.log(`accumulator: ${accumulator} and currval: ${currval}`);
// return accumulator+currval


// },3)


const mytotal = mynums.reduce((accumulator,currval)=> accumulator+currval,0)

console.log(mytotal);


const shoppingcart = [
    {
        itemname:"js course",
        price: 2999
    },
    {
        itemname:"py course",
        price: 3999
    },
    {
        itemname:"java course",
        price: 999
    },
    {
        itemname:"web dev course",
        price: 12999
    },
    
]

const pricetopay = shoppingcart.reduce((acc,item) => acc + item.price,0)
console.log(pricetopay)