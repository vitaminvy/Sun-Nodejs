const PORT = process.env.PORT || 3500;
const path = require("path");
const express = require("express");
const app = express(); // app chính là web

//định nghĩa một route để xử lý yêu cầu HTTP GET tới đường dẫn /
// ^/$|/index.html
app.get(/^\/$|\/index(.html)?$/, (req, res)=> // get: đăng kí 1 route 
{
    //res.send("Hello World");
    //sendFile: yêu cầu đường dẫn tuyệt đối
    res.sendFile(path.join(__dirname, "views", "index.html"));
})
app.get(/^\/new-page(.html)?$/, (req, res)=> // get: đăng kí 1 route 
{
    //res.send("Hello World");
    //sendFile: yêu cầu đường dẫn tuyệt đối
    res.sendFile(path.join(__dirname, "views", "new-page.html"));
})
app.get(/^\/old-page(.html)?$/, (req, res)=> // get: đăng kí 1 route 
{
    //res.send("Hello World");
    //sendFile: yêu cầu đường dẫn tuyệt đối
    res.redirect(301,"/new-page.html"); // redirect: chuyển hướng sang URL khác
    //302 by default
})
// app.get(/.*/, (req, res)=> {
//     res.status(404).sendFile(path.join(__dirname, "views", "404.html"));

// })
// route handler
app.get(/^\/hello(\.html)?$/, (req, res, next) => {
    console.log("attempted to load hello.html");
    next();
}, (req, res) => {
    res.send("Hello World");
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

const one = (req, res, next) => {
    console.log("one");
    next();
}
const two = (req, res, next) => {
    console.log("two");
    next();
}
const three = (req, res) => {
    console.log("three");
    res.send("Finished!");
}
app.get(/^\/chain(\.html)?$/, [one, two, three]); //mảng middleware: chạy từng hàm theo thứ tự trong mảng

    
