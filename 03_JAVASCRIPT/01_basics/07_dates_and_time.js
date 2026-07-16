
// dates
let mydate=new Date()
/*console.log(mydate);   //2026-07-08T03:31:31.990Z
console.log(mydate.toString()); //Wed Jul 08 2026 09:01:31 GMT+0530 (India Standard Time)
console.log(mydate.toDateString());  //Wed Jul 08 2026
console.log(mydate.toLocaleDateString()); // 8/7/2026
console.log(mydate.toJSON());//2026-07-08T03:31:31.990Z
console.log(mydate.toLocaleTimeString()); //9:01:31 am   */


//console.log(typeof mydate)

//let mycreateddate=new Date(2026,6,8)
//let mycreateddate=new Date(2026,6,8,5,3)
let mycreateddate=new Date("07-08-2026")
//console.log(mycreateddate.toLocaleString())


let myTimestamp=Date.now()
// console.log(myTimestamp);
// console.log(mycreateddate.getTime())
//console.log(Math.floor(Date.now()/1000))

let newdate=new Date()
console.log(newdate)
console.log(newdate.getMonth())
console.log(newdate.getDay())
