console.log(window);

var sayHello = function(){

}

window.sayHello = function() {

}
window.sayHello();

const path = require('path');

var pathObj = path.parse(__filename);

const EventEmitter = require('events');
const emitter = new EventEmitter();

//Register a Listener
emitter.on('messageLogged',(arg) => {
    console.log('Listener called', arg)
});

//Raise an event
emitter.emit('messageLogged', {id:1, url:'http://'});

//Raise: logging (data: message)