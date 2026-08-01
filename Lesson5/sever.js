const logEvents = require("./logEvents");
const http = require("http");
const path = require("path");
const fs = require("fs");
const fsPromises = require("fs").promises;

const EventEmitter = require("events"); 
class MyEmitter extends EventEmitter {
};
const myEmmitter = new MyEmitter();
myEmmitter.on("log", (msg,fileName)=> logEvents(msg,fileName)); 

/*
Ví dụ:
1. Browser gửi GET http://localhost:3000/users
2. OS nhận request và thấy Node.js đang listen cổng 3000.
3. OS chuyển request cho Node.js.
4. Node.js tạo req, res và gọi callback của createServer().

Kết quả:
req.url    = "/users"
req.method = "GET"
*/
//process: đối tượng có sẵn trong nodejs, đại diện cho tiến trình đang chạy
const PORT = process.env.PORT || 3500;

const serveFile = async(filePath, contentType, response) =>
{
    try{
        const rawData = await fsPromises.readFile(filePath, 
            !contentType.includes("image") ? "utf8" : "" );
        const data = contentType === "application/json" 
            ? JSON.parse(rawData) //        néu là  JSON ➜ Object JavaScript
            : rawData
        response.writeHead(
            filePath.includes("404.html")?404:200,
             {"Content-Type":contentType });
        response.end(
            contentType === "application/json" 
            ? JSON.stringify(data) : data // trở lại thành chuỗi
        );

    }catch(err)
    {
        console.log(err);
        myEmmitter.emit("log", `${err.name}:${err.message}`, "errLog.txt"); 
        response.statusCode = 500; //Server gặp lỗi khi xử lý request.
        response.end();
    }
}
// client gửi request, gọi callbak
//req: thông in client gửi, res: gửi dữ liệu trả về cho client
const server = http.createServer((req, res) => {
    console.log(req.url, req.method); // "/GET"
    myEmmitter.emit("log", `${req.url}\t${req.method}`, "reqLog.txt"); 


    const extension = path.extname(req.url); // lấy phần mở rộng của đường dẫn url
    let contentType;
    switch(extension){
        case '.css':
            contentType = "text/css";
            break;
        case '.js':
            contentType = "text/javascript";
            break;
        case '.json':
            contentType = "application/json";
            break;
        case '.jpg':
            contentType = "image/jpeg";
            break;
        case '.png':
            contentType = "image/png";
            break;
        case '.txt':
            contentType = "text/plain";
            break;
        default:
            contentType = "text/html"

    }

     let filePath = contentType === "text/html" && req.url === "/"
     ? path.join(__dirname,"views", "index.html")
     : contentType === "text/html" && req.url.slice(-1) === "/"
        ? path.join(__dirname,"views", req.url, "index.html")
        : contentType === "text/html" 
            ? path.join(__dirname,"views", req.url)
            : path.join(__dirname, req.url)
    // makes .html extension not require in browser // user không cần gõ: http://localhost:3500/about.html
    // chỉ cần gõ http://localhost:3500/about
    //TH1: Nếu URL không có phần mở rộng và không kết thúc bằng dấu / thì thêm .html vào filePath.
    //vd: browser gửi Browser gửi: GET /about :views/about -> views/about.html
    if(!extension && req.url.slice(-1)!== "/"){ filePath+=".html"}
    const fileExits = fs.existsSync(filePath); 
    if(fileExits)
    {
        serveFile(filePath, contentType, res);
    }else 
    {   // parse: phân tích đường dẫn thành từng phần
        switch(path.parse(filePath).base)
        {
            case "old-page.html": 
                // writeHead(301, { "Location": ... }) gửi về status 301, header Location để browser biết phải chuyển sang URL nào.
                res.writeHead(301, {"Location": "/new-page.html"});//    statusCode (bắt buộc),     headers (không bắt buộc): một object chứa các HTTP header.
                res.end();
                break;
            case "www-page.html":
                res.writeHead(301, {"Location": "/"});
                res.end();
                break;
            default:
                serveFile(path.join(__dirname, "views", "404.html"), "404.html", res);
        }
    }
       // switch (req.url){
    //     case "/":
    //     res.statusCode = 200;
    //     res.setHeader("Content-Type", "text/html");//mô tả dữ liệu mà server sắp gửi.
    //     filePath = path.join(__dirname,"views", "index.html");
    //     fs.readFile(filePath,"utf8", (err,data)=>{
    //         res.end(data); //    Gửi dữ liệu (data) về client (browser).
    //     });
    //     break;


    }

    // if(req.url === "/" || req.url === "/index.html")
    // {
    //     res.statusCode = 200;
    //     res.setHeader("Content-Type", "text/html");//mô tả dữ liệu mà server sắp gửi.
    //     filePath = path.join(__dirname,"views", "index.html");
    //     fs.readFile(filePath,"utf8", (err,data)=>{
    //         res.end(data); //    Gửi dữ liệu (data) về client (browser).
    //     })
    // }
);

//mở server và nghe request trên cổng port
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});






    
