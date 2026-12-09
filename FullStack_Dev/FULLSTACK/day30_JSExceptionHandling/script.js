'Experiment1'
console.log("A");
try{
	console.log("B");
	throw new Error("Something Failed");
	console.log("C");
}catch(error){
	console.log(error.message);
}
console.log("D");
//a,b then it throws error, so next catch executes by skipping remaining code in the try block then data

'Experiment2'
try{
	console.log("Start");
	throw new Error("Failed");
}catch(error){
	console.log("Caught");
}finally{
	console.log("Finally");
}
console.log("End");
//start then it throws error and the catch caught the error and catch will be executed then finally and then end.

'Experiment3'
try{
	let user=null;
	console.log(user.name);
}catch(error){
	console.log(error.name);
	console.log(error.message);
}
//it raises a typeerror, so catch block will be executed

'Experiment4'
class AgeError extends Error{
	constructor(message){
		super(message);
		this.name="AgeError";
	}
}
function checkAge(age){
	try{
		if(age<18){
			throw new AgeError("Age must be 18 or greater");
		}
		console.log(age);
	}catch(error){
		console.log(error.name);
		console.log(error.message);
	}
}
checkAge(15);
checkAge(21);
//for 15 it throws our custom error and then catch executes, for 21 consoles age

'Experiment5'
console.log("A");
Promise.reject(new Error("Failed"))
	.catch((error)=>console.log(error.message))
	.finally(()=>console.log("Cleanup"))
;
console.log("B");
//a,b then promise is rejected and throws error, so catch is executed then finally.

'Experiment6'
async function test(){
	try{
		await Promise.reject(new Error("Request Failed"));
		console.log("Success");
	}catch(error){
		console.log(error.message);
	}finally{
		console.log("Completed");
	}
}
console.log("Start");
test();
console.log("End");
//start, then start executing function then promise response goes to micro so remaining code will pause, then end then catch and finally

'Experiment7'
/*try{
	setTimeout(()=>{
		throw new Error("Failed");
	},0);
}catch(error){
	console.log(error.message);
}*/
setTimeout(()=>{
	try{
		throw new Error("Failed");
	}catch(error){
		console.log(error);
	}
},0);
//first try stops remaining code when error occured, but second case handles the error.

'Challenges'
'Challenge1'
function square(num){
	try{
		if (typeof(num)!=="number" || !Number.isFinite(num)){
			throw new TypeError("Input must be finite number");
		}else{
			if (num<0){
				throw new RangeError("Input must be Greater than Zero");
			}
			return num*num;
		}
	}catch(error){
		console.log(error.name+":"+error.message);
	}
}
square("5");
square(-1);
console.log(square(5));

'Challenge2'
class UserNameError extends Error{
	constructor(message){
		super(message);
		this.name="UserNameError";
	}
}
class EmailError extends Error{
	constructor(message){
		super(message);
		this.name="EmailError";
	}
}
function registration(user){
	try{
		if(!user.name||typeof(user.name!=="string")){
			throw new UserNameError("username required");
		}
		if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)){
			throw new EmailError("Email Required");
		}
		if(!user.age){
			throw new AgeError("Age is Required");
		}
		return user;
	}catch(error){
		console.log(error.name+":"+error.message);
	}
}
let user={name:"Deeven",email:"deeven@gmail.com",age:22};
console.log(registration(user));

'Challenge3'
async function fetchjson(){
	try{
		const response=await fetch("https://jsonplaceholder.typicode.com/users");
		if (!response.ok){
			throw new Error("Fetch Failed");
		}
		const data=await response.json();
		if(!Array.isArray(data)|| data.length===0){
			throw new Error("No user data retrieved");
		}
		return data;
	}finally{
		console.log("fetch Completed");
	}
}
fetchjson()
	.then((data)=>console.log(data[0]))
	.catch(error=>{
		console.error(error.name+":"+error.message);
	})
;
'Challenge4'
function first(){
	second();
}
function second(){
	third();
}
function third(){
	debugger;
}
first();
//we called first,so first places in callstack and calls second so second places in callstack and calls third , third have a breakpoint so it pauses.