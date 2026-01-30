const repl = require("repl");

const local = repl.start("The node console starts now$");

local.on("exit", ()=> {
    console.log("exiting the REPL");
    process.exit();
});