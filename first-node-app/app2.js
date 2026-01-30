const EventEmitter = require('events');

//Creating an  Instance of your created Custom Object Class
const Logger = require('./logger2');
const logger = new Logger();

/*Registering a Listener*/
logger.on('messageLogged', (arg) =>{
   console.log('Listener called', arg);
   });

logger.log('message');