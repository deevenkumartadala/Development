class ValidationError extends Error{
	constructor(message){
		super(message);
		this.name="ValidationError";
	}
}
function validateUser(user){
	if(!user.name||typeof(user.name)!=="string"){
		throw new ValidationError("User name required.");
	}
	if(!user.email||typeof(user.email)!=="string"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)){
		throw new ValidationError("valid User email required.");
	}
	if(!user.age||typeof(user.age)!=="number"||!Number.isFinite(user.age)||user.age<18){
		throw new ValidationError("User age must be 18 or above required.");
	}
	return true;
}
function registerUser(user){
	try{
		validateUser(user);
		return{
			success:true,
			message:"Registration Successful.",
			user:user
		};
	}catch(error){
		return {
			success:false,
			error:error.message
		};
	}finally{
		console.log("Registration Process Completed.");
	}
}
const users=[
	{
		name:"Deeven",
		email:"deeventadala@gmail.com",
		age:22
	},
	{
		name:"",
		email:"invalid-email",
		age:16
	}
];
for (let user of users){
	console.log(registerUser(user));
}