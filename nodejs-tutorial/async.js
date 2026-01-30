console.log("track1")
console.log("track2")
console.log("track3")

console.log("start operation");

function sleep(milliseconds){
    let startTime = new Date().getTime();
    console.log("operation is running");
    while(new Date().getTime()< startTime + milliseconds){
        console.log('in progress');
    }
        console.log("operation is done!");
}

sleep(1000);

console.log("do something else..");