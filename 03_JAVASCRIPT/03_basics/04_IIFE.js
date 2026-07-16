// Immediately Invoked Function Expression (IIFE)

(function chai(){ // named iifi
    console.log(`DB CONNECTED`)
})();//IIFE used to remove the problem created by  pollution of global scope variable      (); semicolon mandatory in IIFE

( (name)=>{
    console.log(`DB CONNECTED two ${name}`);
})('suraqj') 