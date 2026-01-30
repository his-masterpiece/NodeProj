console.log(__filename);
console.log(__dirname); 
let url='http://mylogger.io/log';

function log(message){
    //Send an HTTP request to be done
    console.log(message);
}

module.exports = log;

/*Practice Exercise
const EventEmit = require('events');
const logging = new EventEmit();

//Register the listener
logging.on('messageLogged', function(arg){
console.log('Your event has been successfully called');
})// module.exports.endPoint = url;

//Raising the event
logging.emit('messageLogged' );
*/
