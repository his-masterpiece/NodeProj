const readline= require("readline");
const prompt= require("prompt-sync")();

rl.question(`what is your name?`, (name) => {
    console.log(`Hi ${name}`);
    rl.close();
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const name1 = prompt("whats your name?");
console.log(`Hi ${name1}`);