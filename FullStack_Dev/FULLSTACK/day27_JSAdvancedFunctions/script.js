'Experiment1'
{
    let a = 10;
    const b = 20;
    console.log(a, b);
}
//console.log(a);
//console.log(b);
{
	var c=30;
}
console.log(c);

'Experiment2'
const country = "India";

function outerFunction() {
    const state = "Andhra Pradesh";
    function innerFunction() {
        const city = "Rajahmundry";
        console.log(city);
        console.log(state);
        console.log(country);
    }
    innerFunction();
	//console.log(city);//it throws error cause city is inside innerFunction
}
outerFunction();

'Experiment3'
function outer() {
    let message = "Hello from outer";
    function inner() {
        console.log(message);
    }
    inner();
}
outer();

function outer2() {
    let message = "Hello from outer";
    function inner2() {
        console.log(message);
    }
    return inner2;
}
let result=outer2();
result();

function createCounter() {
    let count = 0;
    function increment() {
        count++;
        console.log(count);
    }
    return increment;
}
const counter = createCounter();

counter();
counter();
counter();
counter();

function createCounter() {
    let count = 0;
    return function() {
        count++;
        console.log(count);
    };
}
const counter1 = createCounter();
const counter2 = createCounter();
counter1();
counter1();
counter1();
counter2();
counter2();
counter1();

function createBankAccount(initialBalance) {
    let balance = initialBalance;
    return {
        deposit(amount) {
			if (amount>0){
				balance += amount;
				return balance;
			}else{
				return "invalid amount";
			}
        },
        withdraw(amount) {
			if (amount>0){
				if (amount > balance) {
					return "Insufficient balance";
				}
				balance -= amount;
				return balance;
			}
			return "Invalid Amount"
        },
        getBalance() {
            return balance;
        }
    };
}
const account = createBankAccount(1000);
console.log(account.getBalance());
console.log(account.deposit(-200));
console.log(account.deposit(500));
console.log(account.withdraw(-300));
console.log(account.withdraw(1600));
console.log(account.withdraw(200));
console.log(account.getBalance());

'Experiment4'
'High order function'
function calculate(a, b, operation) {
    return operation(a, b);
}
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));
console.log(calculate(10, 5, multiply));

'HOF anonymus function'
function calculate1(a, b, operation) {
    return operation(a, b);
}
console.log(calculate1(10, 5, function(a, b) {
    return a + b;
}));
console.log(calculate1(10, 5, function(a, b) {
    return a * b;
}));

'arrowfunction'
function calculate3(a, b, operation) {
    return operation(a, b);
}
console.log(calculate3(10, 5, (a, b) => a + b));
console.log(calculate3(10, 5, (a, b) => a * b));
console.log(calculate3(10, 5, (a, b) => a - b));

'Practical Project'
const tasksArray = [
    { id: 1, name: "Learn JavaScript", priority: 3, completed: false },
    { id: 2, name: "Practice CSS", priority: 2, completed: true },
    { id: 3, name: "Build project", priority: 5, completed: false },
    { id: 4, name: "Revise HTML", priority: 1, completed: true }
];
function createTaskProcessor(task){
	let tasks=task;
	return {
		getAllTasks(){
			return tasks;
		},
		getCompletedTasks(){
			return tasks.filter(task=>task.completed===true);
		},
		getPendingTasks(){
			return tasks.filter(task=>task.completed===false);
		},
		getHighPriorityTasks(){
			return tasks.filter(task=>task.priority>=4);
		},
		processTasks(callback) {
			return callback(tasks);
		}
	};
}
let task=createTaskProcessor(tasksArray);
console.log(task.getAllTasks());
console.log(task.getCompletedTasks());
console.log(task.getPendingTasks());
console.log(task.getHighPriorityTasks());
console.log(task.processTasks(tasks => tasks.map(t => t.name)));
console.log(task.processTasks(tasks =>
    tasks.map(t => `${t.name}: ${t.priority}`)
));
console.log(task.processTasks(tasks => tasks.length));
console.log(task.processTasks(tasks =>
    tasks.filter(t => !t.completed)
));

'Independent Challenges'
'Challenge1'
let x = 10;
function test() {
    let x = 20;
    console.log(x);
}
test();//20 cause inside the function x is 20.
console.log(x);//10 cause the value of x is 10.

let a1 = 100;
function outer3() {
    let b = 200;
    function inner3() {
        console.log(a1 + b);
    }
    inner3();
}
outer3();//300 cause it initializes its variable b 200 and calls inner, and in inner it adds both a and b and a is global variable have value 100.

function test() {
    if (true) {
        let value = 50;
    }
    //console.log(value);
}
test();//throws error cause value is block scope created in if block.

'Challenge2'
function createCounter2() {
    let count = 0;
    return {
		increment() {
			return ++count;
		},
		decrement() {
			return --count;
		},
		reset(){
			return count=0;
		},
		getValue(){
			return count;
		}
    };
};
let counter3=createCounter2();
let counter4=createCounter2();
console.log(counter3.increment());//1
console.log(counter4.increment());//1
console.log(counter3.reset());//0
console.log(counter4.getValue());//1
'the closure preserves access to the variable, not just its original value.'

'Challenge3'
function operate(a,b,operate){
	return operate(a,b);
}
function add(a,b){
	return a+b;
}
function sub(a,b){
	return a-b;
}
function mul(a,b){
	return a*b;
}
function div(a,b){
	if (b!==0){
		return a/b;
	}
	return "not divisible by zero";
}
console.log(operate(5,0,div));

'Challenge4'
function createMultiplier(multiplier){
	return (num=>num*multiplier);
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
const tenTimes = createMultiplier(10);

console.log(double(5));    // 10
console.log(triple(5));    // 15
console.log(tenTimes(5));  // 50

'Challenge5'
const employees = [
    { name: "Ravi", salary: 30000, department: "IT" },
    { name: "Priya", salary: 45000, department: "HR" },
    { name: "Arjun", salary: 50000, department: "IT" },
    { name: "Sneha", salary: 35000, department: "HR" },
    { name: "Kiran", salary: 60000, department: "IT" }
];
function processEmployees(employees,callback){
	return callback(employees);
}
function employeeNames(employees){
	return employees.map(employee=>employee.name);
}
function employeesSalaryGreat40k(employees){
	return employees.filter(employee=>employee.salary>40000);
}
function totalSalaryExpenditure(employees){
	return employees.reduce((total,employee)=>total+employee.salary,0);
}
function itEmployees(employees){
	return employees.filter(employee=>employee.department==="IT");
}
function itEmployeesSalaryGreat40k(employees){
	return employees.filter(employee=>employee.department==="IT" && employee.salary>40000);
}

console.log(processEmployees(employees,employeeNames));
console.log(processEmployees(employees,employeesSalaryGreat40k));
console.log(processEmployees(employees,totalSalaryExpenditure));
console.log(processEmployees(employees,itEmployees));
console.log(processEmployees(employees,itEmployeesSalaryGreat40k));

'Challenge6'
function createAccessManager(passwd){
	let password=passwd;
    return {
        checkPassword(input) {
            return input === password
                ? "access granted"
                : "access denied";
        },
        changePassword(oldPassword, newPassword) {
            if (oldPassword === password) {
                password = newPassword;
                return "password changed";
            }
            return "access denied";
        },
        getStatus() {
            return "Process is Running";
        }
    };
}
let deeven = createAccessManager(12345);
console.log(deeven.checkPassword(12345));
console.log(deeven.changePassword(12345, 2345));
console.log(deeven.checkPassword(12345));
console.log(deeven.checkPassword(2345));
console.log(deeven.changePassword(12345, 9999));