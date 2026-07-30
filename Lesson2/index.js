const fsPromise = require("fs").promises;
const path = require("path");

const fileOps = async() => {
    try 
    {
        // có await: hàm fileOps() sẽ tạm dừng ở đây cho đến khi đọc xong.
        const data = await fsPromise.readFile(path.join(__dirname, "files", "starter.txt"), "utf-8");
        console.log(data);
        //unlink: xoá một file ra khỏi ổ đĩa
        await fsPromise.unlink(path.join(__dirname, "files", "starter.txt"));
        await fsPromise.writeFile(path.join(__dirname, "files", "promiseWrite.txt"),data);
        await fsPromise.appendFile(path.join(__dirname, "files", "promiseWrite.txt"),"\n\n Nice to meet you");
        await fsPromise.rename(path.join(__dirname, "files", "promiseWrite.txt"),path.join(__dirname, "files", "promiseComplete.txt"));
        const newData = await fsPromise.readFile(path.join(__dirname, "files", "promiseComplete.txt"), "utf-8");
        console.log(newData);
    }catch (err)
    {
        console.error(err)
    }
}
fileOps();

// fs.readFile("./files/starter.txt","utf8",(err,data)=>
// {
//     if (err) throw err;
//     //console.log(data); // đọc ra dạng buffer nếu chưa có utf8
//     //console.log(data.toString()); 
//     console.log(data)
// })
// //path.join: nối nhiều đoạn đường dẫn thành một đoạn hợp lệ
// fs.readFile(path.join(__dirname, "files", "starter.txt"),"utf8",(err,data)=>
// {
//     if (err) throw err;
//     //console.log(data); // đọc ra dạng buffer nếu chưa có utf8
//     //console.log(data.toString()); 
//     console.log(data)
// }) //There was an uncaugh error: Error: ENOENT: no such file or directory, open './files/hello.txt'

//writeFile: ghi đè
// fs.writeFile(path.join(__dirname, "files", "reply.txt"),"Nice to meet you",(err)=>
// {
//     if (err) throw err;
//     console.log("Write complete")
//     //appendFile:Thêm vào cuối 
// fs.appendFile(path.join(__dirname, "files", "reply.txt"),"\n\n Yes is it",(err)=>
// {
//     if (err) throw err;
//     console.log("Append complete")

//     fs.rename(path.join(__dirname, "files", "reply.txt"),path.join(__dirname, "files", "Newreply.txt"), (err)=>
// {
//     if (err) throw err;
//     console.log("Rename complete")
// }) 
// }) 


// }) 

//exit on uncaught errors
//process là object đại diện cho tiến trình cho Nodejs hiện tại(global object)
process.on('uncaughtException', err => { //uncaughtException: nếu có lỗi xảy ra mà không có try catch
    console.error(`There was an uncaugh error: ${err}`); 
    process.exit(1);
    //exit(0): kết thúc bình thường, exit(1): kết thúc vì lỗi
    }
)


    