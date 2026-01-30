//  Data types: String, Number, Boolean, Object and Array

const fullName = "Segun Adetu";
let skills = "FSD";
let myAge = 18;
let isMongDBHard = false;
let profile = {
    fullName: "Segun Samuel",
    skills:   "FSD",
}

let mySkills = ["RDBMS", "HTML", "CSS"];

console.log(mySkills[0]);

function greeting() {
    global.console.log("Good morning", fullName);
}

greeting();
let hello = "Hello World from React.js";
let justNode = hello.slice(17);
console.log(`Who let the ${justNode} out`);
console.log(__dirname)
console.log(__filename)