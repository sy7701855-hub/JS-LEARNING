const accountId=1453
let accountEmail="sy76566@gmail.com"
var accountPassword="12345"
accountCity="delhi"
let accountState;

// accountId = 2  not allowed
accountEmail="hc@hc.com"
accountPassword="543213"
accountCity="Bengaluru"
console.log(accountId);
/* prefer not to use var  bcz of issue in block scope and functional scope */
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
