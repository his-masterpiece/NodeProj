/*  
// console.log("This is Nodejs for beginners");
// console.log("This is a first on NodeJS");
// console.log("Command line is used in NodeJS");
// process.exitCode=1;
const _ = require("lodash");
const arr = [1,4,6,8];
//console.log(_.chunk(arr));
console.log(_.last(arr));
const cowsay = require("cowsay");
console.log(cowsay.say({
    text: "I am learning Nodejs",
    e:  "00",
    T: "U", 
})) 

const car = require("./car")
const {tesla, ford} = require("./car")
console.log(JSON.stringify(tesla,null, 2));
console.log(JSON.stringify(ford, null, 3)); */

const path = require("path");

const filePath = "C:/Users/USER/Desktop/Nodeproj/nodejs-tutorial/files/Sample.txt";
/*
//dirname
console.log(path.dirname(filePath))
//basename
console.log(path.basename(filePath))
//extension
console.log(path.extname(filePath))

console.log(__filename)
console.log(__dirname)*/

// const sampleFile = 'Sample.txt';
// console.log(path.join(path.dirname(filePath)), sampleFile);

//Readfile using the Assync version 
// fs.readFile(filePath, "utf-8",(err,data)=>{
//     if (err) throw new Error("Something went wrong!");
//     console.log(data.toString());
// });

//Reading using the Synchronous method
try {
    const data = fs.readFileSync(
        path.join(__dirname, "files", "Sample.txt", "utf-8"),
        "utf-8"
    );
    console.log(data);
}
catch (err){ 
}

//
const fs = require("fs");
const fsPromise = require("fs").promises;
console.log(fs);
// try{
//     const data = fs.readFileSync(
//       path.join(__dirname,"files","sample.txt"),
//       "utf-8"
//     );
//      console.log(data);   
//     } catch (err){
//         console.log(err);
//     }

    const filereading = async() => {
        try{
            const data = await fsPromise.readFile(filePath, {encoding: "utf-8"});
            console.log("FS PROMISES: ",data)
        }
     
    catch (err){
        console.log(err);
    }
};

filereading();

//Write to a File
const txtFile = path.join(__dirname, "files", "text.txt")
const content = "I love this nodejs tutorial series";
// fs.writeFile(txtFile, content,(err)=>{
//         if (err) throw new Error("Something went wrong!");
//         console.log("Write Operation Completed Successfully");
   

// fs.readFile(txtFile, "utf-8", (err, data) => {
//     if (err) throw new Error(err);
//     console.log(data);
// })
// });

const writingInfile=async ()=>{
    try {
        await fsPromise.writeFile(txtFile, "\n We have give a new name to the file", {
            flag: "a+",
        });
       
    //await fsPromise.appendFile(txtFile, "\n this is the file appender");
    await fs.promises.rename(txtFile, path.join(__dirname,"files", "text.txt") )
    const data = await fsPromise.readFile(path.join(__dirname,"files", "text.txt"));
    console.log(data.toString());
    }
    catch (err){
        console.log(err);
    }    
};

writingInfile();



// const filereading = async ()=>{
//     try{
//         const data = await fsPromise.readfile(filePath, {encoding })
//         console.log("FS PROMISES: ", data);
//            }
//     catch (err){
//         console.log(err);
//     }
// }
