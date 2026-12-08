'Experiment1'
console.log("A");
Promise.resolve().then(()=>console.log("B"));
console.log("C");
//synchronus tasks executes first that are a and c and then microtask executes that are back

'Experiment2'
console.log("Start");
setTimeout(()=>console.log("Timer"),0);
Promise.resolve().then(()=>console.log("Promise"));
console.log("End");
//synchronus that are start and end,then micro that are promise,then macro that are timer.

'Experiment3'
console.log("1");
queueMicrotask(()=>console.log("2"));
Promise.resolve().then(()=>console.log("3"));
queueMicrotask(()=>console.log("4"));
console.log("5");
//sync that are 1 and 5,then micros stack in order 2,3,4

'Experiment4'
console.log("A");
Promise.resolve().then(()=>{
	console.log("B");
	Promise.resolve().then(()=>console.log("C"));
});
Promise.resolve().then(()=>console.log("D"));
console.log("E");
//sync that are a and e, then micro that are b and d, after that c cause it add to the stack after calling the b so it queued after execution of b.

'Experiment5'
console.log("Start");
Promise.resolve().then(()=>{
	console.log("Promise");
	setTimeout(()=>console.log("Timer inside Promise"),0);
});
setTimeout(()=>console.log("Normal Timer"),0);
console.log("End");
//sync start and end then promise then normal timer then timer inside promise, cause it enters to the stack after promise call.

'Experiment6'
async function first(){
	console.log("A");
	await Promise.resolve();
	console.log("B");
}
console.log("Start");
first();
console.log("End");
//start ,A , end,B cause sync are start then function in function await pauses the remaining and then sync end and b.

console.log("1");
setTimeout(()=>{
	console.log("2");
	Promise.resolve().then(()=>console.log("3"));
},0);
Promise.resolve().then(()=>{
	console.log("4");
	setTimeout(()=>console.log("5"),0);
});
queueMicrotask(()=>console.log("6"));
console.log("7");
//sync 1,7 then micro 4,6, then macro 2,then micro inside macro 3,then finally macro inside micro 5.

'Challenges'
'Challenge1'
console.log("A");
setTimeout(()=>console.log("B"),0);
Promise.resolve().then(()=>console.log("C"));
queueMicrotask(()=>console.log("D"));
console.log("E");
//sync a,e then micro c,d then macro b

'Challenge2'
Promise.resolve().then(()=>{
	console.log("1");
	queueMicrotask(()=>console.log("2"));
	console.log("3");
});
queueMicrotask(()=>console.log("4"));
//micro 1,3,4 then micro inside micro 2

'Challenge3'
async function calculate(){
	console.log("Calculate 1");
	await Promise.resolve();
	console.log("Calculate 2");
	await Promise.resolve();
	console.log("Calculate 3");
}
console.log("Start");
calculate();
console.log("Finish");
//sync start and calculate 1 then sync finish then micro 2,3

'Challenge4'
console.log("Begin");
Promise.resolve().then(()=>console.log("Promise 1"));
Promise.resolve().then(()=>console.log("Promise 2"));
queueMicrotask(()=>console.log("Queued Process"));
console.log("Finish");
//sync begin and finish then micro promise 1, promise 2, Queued Process