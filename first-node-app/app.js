 /*function sayHello(name){
    console.log('Hello '+name);// a global object
 }
 sayHello('Samuel');

 var message='Welcome';
console.log(message);

 console.log(module)

 const log = require('./logger');
 console.log(log)

 log('message')
 
//path module
 const path = require('path');
 var pathObj = path.parse(__filename);
 console.log(pathObj);

// os module
 const os = require('os');
 var totalMemory = os.totalmem();
 var freeMemory = os.freemem();

 console.log('Total Memory: ' +totalMemory);
//Using Template String
 console.log(`Total Memory: ${totalMemory}`);
 console.log(`Free Memory: ${freeMemory} `)

 //fs module
 const fs = require('fs');
//Sync method 
 const files = fs.readdirSync('./');
 console.log(files);

// Async method 
fs.readdir('./', function(err, files){
   if (err) console.log('Error', err);
   else console.log('Result', files);
});

// Events module
const EventEmitter = require('events');
const emitter = new EventEmitter();

/*Registering a Listener
emitter.on('messageLogged', function(arg){
   console.log('Listener called', arg);
});

log('message');
*/

// http module
const http = require('http');

const server = http.createServer((req, res) =>{
   if (req.url === '/'){
      res.write('Hello World');
      res.end();
   }
    if (req.url === '/api/courses'){
      res.write(JSON.stringify([1,2,3]));
      res.end();
   }
});

// server.on('connection', (socket) =>{
//    console.log('New connection...')
// });
  
server.listen(3000);
console.log('Listening on port 3000.');

