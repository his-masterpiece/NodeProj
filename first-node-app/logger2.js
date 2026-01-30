const EventEmitter = require('events');

//Raising an event, creating a class
class Logger extends EventEmitter{
  log(message){
    //Send an HTTP request to be done
    console.log(message);

    /*Raising an event*/
this.emit('messageLogged', {id:1, url: 'http://'});
}
}


module.exports = Logger;