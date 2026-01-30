 function asyncTask(cb){
    setTimeout(()=> {
        cb(null, "This is data from server");
    }, 0);
 }

 asyncTask((err, data)=>{
    if (err) {
        throw err;
    } else {
        console.log("data", data);
    }
 });


/*
//Call back async
 function makeApiCall(cb) {
    setTimeout(()=> {
        console.log("This is Async task execution");
    }, 0)
 } */