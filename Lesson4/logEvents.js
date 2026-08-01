const {format} = require ("date-fns");
const  {v4: uuid} = require("uuid"); //v4: là version

const fs = require("fs");
const fsPromises = require("fs").promises
const path = require("path");

const logEvents = async (message) => {
    const dateTime = format(new Date(), "yyyyMMdd\tHH:mm:ss\n");
    const logItem = `${dateTime}\t ${uuid()}\t${message}`;
    console.log(logItem);
    try
    {
        if(!fs.existsSync(path.join(__dirname, 'logs')))
        {
            await fsPromises.mkdir(path.join(__dirname, 'logs'));
        }
        //testing


        await fsPromises.appendFile(path.join(__dirname, "logs", "evenLog.txt"),logItem);

    }catch (err)
    {
        console.error(err)
    }
}
module.exports = logEvents;
