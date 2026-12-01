'Experiment1'
console.log("Start");//Start
let a = 10;
let b = 20;
let result = a + b;
console.log(result);//30
console.log("End");//End

'Experiment2'
function a1() {
    console.log("A");
    b1();
    console.log("A End");
}
function b1() {
    console.log("B");
    c1();
    console.log("B End");
}
function c1() {
    console.log("C");
}
a1();
/*
A
B
C
B End
A End
a calls and executes first console, and calls b,
b executes first console and calls c,
c executes and then removed from stack,
b completes and removed,
and last a completes.
*/


'Experiment3'
console.log("1");
setTimeout(() => {
    console.log("2");
}, 0);
console.log("3");

'Experiment4'
setTimeout(()=>{
    console.log("1st Callback");//1st
},1000);
setTimeout(()=>{
    console.log("2nd Callback");//2nd
},2000);
setTimeout(()=>{
    console.log("3rd Callback");//3rd
},3000);

'Experiment5'
const promise = new Promise(function(resolve, reject) {
    resolve("Server response received")
    setTimeout(function() {
        reject("Something went wrong");
    }, 3000);
});
console.log("Request started");
promise
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error){
        console.log(error);
    })
    .finally(()=>{
        console.log("Promise Completed");
    })
;
console.log("Request is processing");

'Experiment6'
Promise.resolve(5)
    .then(value=>value*10)
    .then(value=>value-10)
    .then(value=>value/2)
    .then(value=>console.log(value))
;

'Experiment7'
setTimeout(async ()=>{
    try{
        await Promise.reject("Request failed");
    }catch(error){
        console.log("Error:",error);
    }finally{
        console.log("async and await done");
    }
},2000);

'Challenges'
'Challenge1'
console.log("Start");
setTimeout(()=>console.log("After 2 seconds"),2000);
setTimeout(()=>console.log("After 4 seconds"),4000);
console.log("End");

'Challenge2'
function checkNumber(num){
    if (num>10){
        Promise.resolve("Success")
            .then(message=>console.log(message));
    }else{
        Promise.reject("Fail")
            .catch(message=>console.log(message));
    }
}
checkNumber(5);
checkNumber(10);
checkNumber(15);

'Challenge3'
Promise.resolve(10)
    .then(value=>value*3)
    .then(value=>value+20)
    .then(value=>value-10)
    .then(value=>console.log(value))
;

'Challenge4'
async function multiplyNumDelay(num){
    await new Promise((resolve)=>setTimeout(resolve),1000);
    let result=num*2;
    console.log(result);
    return result;
}
console.log(multiplyNumDelay(5));

'Challenge5'
async function jsonPlaceHOlder(){
    try{
        const response=await fetch("https://jsonplaceholder.typicode.com/users");
        const users=await response.json();
        const usersNames=users.map(user=>user.name);
        const usersEmail=users.map(user=>user.email);
        const userInSouthChristy=users.filter(user=>user.city==="South Christy");
        const totalUsers=users.length;
        const allCompanies=users.map(user=>user.company.name);
        return [usersNames,usersEmail,userInSouthChristy,totalUsers,allCompanies];
    }catch(error){
        console.log("Error:",error);
    }
}
jsonPlaceHOlder()
    .then(result=>{
        for (let i=0;i<result.length;i++){
            console.log(result[i]);
        }
    })
;

'Challenge6'
async function invalidURL(){
    try{
        const response = await fetch("https://deevenkumartadala.com");
        const result=response.json();
        console.log(result);
    }catch(error){
        console.log("Request Failed");
        console.log(error);
    }
}
invalidURL();