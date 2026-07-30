const {format} = require ("date-fns");
const  {v4: uuid} = require("uuid"); //v4: là version
console.log(format(new Date(), "yyyyyMMdd\tHH:mm:ss"));
console.log("hello");
console.log(uuid());
console.log();