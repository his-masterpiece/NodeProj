const promise = new Promise((resolve, reject) => {
    console.log("Async task execution");
    if (true){
        resolve();
    }
    else {
        reject();
    }
});

promise.then(()=>{console.log('Passed!')}, ()=>{console.log('Failed!')});

//chaining in promises(equivalent to callback hell)
const p = Promise.reject('failed');

p.then((val)=>{
    console.log(val);
    return 'done2';
}).then((val)=>{
    console.log(val)
    //return "done3";
})
.then((val) => console.log(val))
.catch((val)=> console.log(val));


//Using Promise.all and Promise.race
const makeApiCall = (time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('This API executed in: '+time);
        },time)
    })
}

//makeApiCall(1000).then((val)=> console.log(val))
 let multiApiCall = [makeApiCall(1000), makeApiCall(2000), makeApiCall(500)];

 //to return the values of all the APIcalls
 Promise.all(multiApiCall).then((values)=>{
    console.log(values);
 });
 
 Promise.race(multiApiCall).then((value)=> {
    console.log(value);
 });