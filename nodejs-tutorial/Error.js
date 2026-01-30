//#1 - Error Object
const error= new Error("I am a message letting you know something went wrong");
// console.log(error.message);
//  console.log(error.stack);

//#2- Using throw
// throw new Error("This is an error object")
const {CustomError} =  require("./customError");
// throw new CustomError("This is a custom error object");


//3- Using try and Catch
// try {
//     doSomething()
// }
// catch (e) {
//     console.log("Error Occurred");
//     console.log(e);
// }

function doSomething() {
    const data = fetch("localhost:300/api");
    console.log("I am from doSomething Function")
    //const data = "I am from doSomething Function";
    return data;
}

//4- Using Uncaught Exception
// Exception with Promises
process.on("uncaughtException", (err)=> {
    console.log("There was an uncaught exception")
process.exit(3);



 });

doSomething();

//5 Using Exception with Promises
// const promise = new Promise((resolve, reject)=>{
//     if (true) {
//         resolve(doSomething());
//     }
//     else {
//         reject(doSomething());
//     }
// });

// promise.then((val)=> {
//     console.log(val)
// })
// .catch((err) => {
//     console.log("Error Occured");
//     console.log(err);
// });

//With Assync and Await
const someFunction = async () => {
    try{
        await doSomething();
    } catch(err){
        throw new CustomError(error.message);
    }
};

someFunction();

