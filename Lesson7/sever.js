const PORT = process.env.PORT || 3500;
const path = require("path");
const {logger} = require("./middleware/logEvents");
const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const app = express(); // app chính là web

//custom middleware logger
app.use(logger);

// CORS = Cross-Origin Resource Sharing.
// Origin là nơi tạo ra request, ví dụ frontend Live Server, React app, hoặc website thật.
// Origin không phải lúc nào cũng có. Khi gõ URL trực tiếp trên browser, origin có thể là undefined.
// http://127.0.0.1:5500: origin của Live Server trong VS Code.
// https://www.yoursite.com: origin của website thật khi deploy lên server.
const whiteList = ["https://www.yoursite.com", "http://127.0.0.1:5500", "http://localhost:3500"]; // Danh sách origin được phép gọi tới server này.
// corsOptions là object cấu hình để truyền vào cors().
const corsOptions = {
    // Middleware cors tự lấy request header Origin rồi truyền giá trị đó vào biến origin.
    origin: (origin, callback) => {
        // Nếu origin nằm trong whiteList: cho phép request cross-origin.
        // Nếu !origin: cho phép request không có Origin header, ví dụ gõ URL trực tiếp, curl, Postman, hoặc same-origin request.
        if(whiteList.indexOf(origin) !== -1 || !origin) { 
            callback(null,true); // Không có lỗi, cho phép CORS.
    }
    else {

        callback(new Error("Not allowed by CORS")); // Origin có gửi lên nhưng không nằm trong whiteList, nên chặn request.
    }
} , optionsSuccessStatus: 200 // Trả về status code 200 cho preflight request OPTIONS thành công.
}
// Dùng middleware cors với cấu hình ở trên.
// Middleware này sẽ thêm các CORS header vào response nếu request được phép.
app.use(cors(corsOptions));

// built-in middleware to handle urlencoded data
// in other words, form data:
// 'content-type: application/x-www-form-urlencoded'

//use: đăng kí middleware, chạy trước route handler,“Mỗi request đi vào server, hãy chạy middleware này trước.”
//urlencoded():middleware có sẵn của Express, Đọc dữ liệu được gửi từ form HTML (application/x-www-form-urlencoded) và đưa vào req.body.
app.use(express.urlencoded({extended: false})); //extended: false -> chỉ hỗ trợ parse dữ liệu URL-encoded đơn giản, true -> parse URL-encoded phức tạp (object, array lồng nhau)

// built-in middleware for json
app.use(express.json()); // đọc dữ liệu được gửi từ client (application/json) và đưa vào req.body.
app.use(express.static(path.join(__dirname, "public"))); //middleware: phục vụ các file tĩnh (HTML, CSS, JS, hình ảnh) từ thư mục public. Khi client gửi request cho các file tĩnh, Express sẽ tìm kiếm trong thư mục public và trả về file tương ứng mà không cần định nghĩa route riêng cho từng file.

app.get(/^\/$|\/index(.html)?$/, (req, res)=> // get: đăng kí 1 route 
{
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
//Route là đường dẫn (URL) kết hợp với HTTP Method mà server dùng để quyết định hàm nào sẽ xử lý request.
//Route = HTTP Method + URL + hàm xử lý request.
app.get(/^\/chain(\.html)?$/, [one, two, three]); //mảng middleware: chạy từng hàm theo thứ tự trong mảng
//app.use() → match theo tiền tố (prefix) của URL.
//app.all() → match theo route được khai báo (đồng thời chấp nhận mọi HTTP Method).

//route matching: Nếu request đã được một route phía trên xử lý và đã gửi response (res.send(), res.json(), res.sendFile()…), thì vòng đời của request kết thúc. Express sẽ không đi xuống app.all("*") nữa.
app.all("/{*splat}",(req, res) => {
    res.status(404);
    //    *splat là wildcard có tên,     /{*splat} sẽ khớp mọi route, kể cả /.
    if(req.accepts("html"))
        {    res.sendFile(path.join(__dirname, "views", "404.html"));
} //accepts(): kiểm tra xem client có chấp nhận kiểu dữ liệu nào trong response hay không, dựa trên header Accept của request.
else if(req.accepts("json")) //json: thường dùng cho API như postman
        {    res.json({error: "404 Not Found"}); 
} 
else 
{
    res.type("txt").send("404 Not Found");
}
});

app.use(errorHandler); //middleware xử lý lỗi, phải đặt sau các route handler, vì middleware này chỉ được gọi khi có lỗi xảy ra trong các route handler trước đó.

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
