const promise = new Promise((resolve, reject)=> {
    console.log("Async task execution");
    throw 'err';    

    if (false) {
        const person = { name: "Segun"}
        resolve(person); 
    }
    else {
        const error = { errCode: "1001"}
        reject(error);
    }

});

promise.then(
    (val) => {
        console.log(val);
    },
    // (err) => {
    //     console.log(err);
    // }
)
.catch((err)=> console.log(err))
.finally(()=>{
    console.log('clean up');
})

//An already resolved or rejected promise
// let p = Promise.resolve("execution is done");
let p = Promise.reject("execution is rejected")

p.then((val) => console.log(val))
.catch((val)=> console.log(val));
function asyncTask(){
    return Promise.resolve();
}

asyncTask().then(() => console.log(name));
const name="Dipesh";

