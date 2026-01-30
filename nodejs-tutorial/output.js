// const x= "1";
// const y = "2";
// console.log (x,y);
// console.clear();

console.log("I am %s and I am %d years old", "Segun Adetu", 29);
console.count("I am an Adetu");
console.count("I have a goal of becoming a Full Stack Dev");
// console.count("I am an Adetu");
// console.countReset("I am an Adetu");
// console.count("I am an Adetu");

// const function0 = () => console.trace();
// const function1 = () => function0 ();
// function1();

// const sum = () =>  console.log(`The sum of 2 and 3 is: ${2+3}` );
// const mul = () => console.log(`The product of 4 and 5 is: ${4*5}`);

// const measureTime = () => {
//     console.time("sum()");
//     sum();
//     console.timeEnd("sum()");
//     console.time("mul()");
//     mul();
//     console.timeEnd("mul()");
    
// };
// measureTime();

const ProgressBar = require("progress");

const bar = new ProgressBar("Downloading [:bar] :rate/bps  :percent :etas", {total:20,

});

const timer = setInterval(()=>{
    bar.tick();
    if (bar.complete){
        clearInterval(timer);
    }
   }, 100);

   const chalk = require("chalk");
   console.log(chalk.green("This is a Tutorial for NodeJS"));