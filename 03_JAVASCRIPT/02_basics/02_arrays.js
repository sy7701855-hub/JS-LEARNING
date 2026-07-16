const marvel_heros=["thor","ironman","spiderman"]
const dc=["superman","flash","batman"]

//marvel_heros.push(dc) // it take a dc as an element it means complete dc array store as element in marvel_heros array

//console.log(marvel_heros)
// console.log(marvel_heros[3])
// console.log(marvel_heros[3][1])

marvel_heros.concat(dc)
// console.log(marvel_heros)
// console.log(marvel_heros[3])

// const allheros=marvel_heros.concat(dc)
// console.log(allheros)


// +++++++++++++spread operator++++++++++++//

const all_new_heros=[...marvel_heros,...dc]
//console.log(all_new_heros);

const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array = another_array.flat(Infinity)
//console.log(real_another_array)

//console.log(Array.isArray("suraj")) 
//  // using Array.from in next line it convert into an array 

//console.log(Array.from({name:"suraj"})) 
// //  interesting bcz it return empty array it does not convert


let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3))



