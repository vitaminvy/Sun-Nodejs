const logEvents = require("./logEvents");
const EventEmitter = require("events"); 
class MyEmitter extends EventEmitter {
    //MyEmitter kế thừa EventEmitter nên tự động có on, emit, once,..
};
//intitialize object
const myEmmitter = new MyEmitter();

//add listener for the log event 
myEmmitter.on("log", (msg)=> logEvents(msg)); // on: chỉ mới đăng kí 
setTimeout(()=>
{{
    //Emit event: nếu không có emit thì callback không bao giờ chạy
    myEmmitter.emit("log", "log event emiited!"); //emit: phát sự kiện
    
}},1000)