const fs = require("fs");
if(!fs.existsSync("./new")) //existsSync(path): kiểm tra xem file, thư mục có tồn tại không.
{fs.mkdir("./new", (err)=>{
    if(err)throw err;
    console.log("Directory created")

});}

if(fs.existsSync("./new")) 
{fs.rmdir("./new", (err)=>{
    if(err)throw err;
    console.log("Directory removed")

});}
