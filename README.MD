# Lesson 1: Tổng Quan Về Node.js Và Module

## 1. Node.js là gì?

Node.js là môi trường chạy JavaScript bên ngoài trình duyệt. Thay vì chỉ chạy trong browser như JavaScript thông thường, Node.js cho phép chạy JavaScript trực tiếp trên máy tính hoặc server.

Trong Lesson1, file chính đang học là:

```bash
Lesson1/sever.js
```

Chạy file bằng lệnh:

```bash
node Lesson1/sever.js
```

## 2. Node.js khác Vanilla JavaScript như thế nào?

Một số điểm khác biệt quan trọng:

- Node.js chạy trên server hoặc terminal, không chạy trong browser.
- `console.log()` sẽ in kết quả ra terminal.
- Node.js dùng object toàn cục là `global`, còn browser dùng `window`.
- Node.js có sẵn nhiều core module như `os`, `path`, `fs`, `http`, ...
- Node.js thường dùng CommonJS module với `require()` và `module.exports`.
- Một số API của browser không có trong Node.js, ví dụ: `document`, `window`, `alert()`, `localStorage`.

Ví dụ:

```js
console.log(global);
```

## 3. Sử dụng Core Module trong Node.js

Core module là các module có sẵn trong Node.js, không cần cài thêm package.

### Module `os`

`os` dùng để lấy thông tin về hệ điều hành.

```js
const os = require("os");

console.log(os.type());
console.log(os.version());
console.log(os.homedir());
```

Một số method đã học:

- `os.type()`: lấy loại hệ điều hành.
- `os.version()`: lấy phiên bản hệ điều hành.
- `os.homedir()`: lấy đường dẫn thư mục home của user.

### Module `path`

`path` dùng để xử lý đường dẫn file hoặc thư mục.

```js
const path = require("path");
```

Một số giá trị và method đã học:

- `__dirname`: đường dẫn đến thư mục chứa file hiện tại.
- `__filename`: đường dẫn đầy đủ đến file hiện tại.
- `path.dirname(__filename)`: lấy thư mục cha của file.
- `path.basename(__filename)`: lấy tên file ở cuối đường dẫn.
- `path.extname(__filename)`: lấy phần mở rộng của file.
- `path.parse(__filename)`: phân tích đường dẫn thành nhiều phần.

Ví dụ:

```js
console.log(__dirname);
console.log(__filename);
console.log(path.basename(__filename));
console.log(path.extname(__filename));
console.log(path.parse(__filename));
```

## 4. CommonJS Module

Node.js sử dụng CommonJS để chia code thành nhiều file và tái sử dụng code.

Có hai phần chính:

- Export: đưa function, object hoặc value ra ngoài file hiện tại.
- Import: nạp module từ file khác vào file hiện tại.

## 5. Export Function Từ File `math.js`

Trong file `Lesson1/math.js`, các function được export bằng `exports`.

```js
exports.add = (a, b) => a + b;
exports.sub = (a, b) => a - b;
exports.multiply = (a, b) => a * b;
exports.divide = (a, b) => a / b;
```

Ý nghĩa:

- `exports.add`: export function `add`.
- `exports.sub`: export function `sub`.
- `exports.multiply`: export function `multiply`.
- `exports.divide`: export function `divide`.

`exports` là alias của `module.exports`, có thể hiểu là cách đưa dữ liệu hoặc function ra ngoài để file khác sử dụng.

Một cách export khác:

```js
module.exports = { add, sub, multiply, divide };
```

## 6. Import Module Tự Tạo

Trong file `Lesson1/sever.js`, ta import module `math.js`.

Cách import cả object:

```js
const math = require("./math");

console.log(math.add(2, 3));
```

Cách import bằng destructuring:

```js
const { add, sub, multiply, divide } = require("./math");

console.log(add(2, 3));
console.log(sub(2, 3));
console.log(multiply(2, 3));
console.log(divide(2, 3));
```

Kết quả:

```txt
5
-1
6
0.6666666666666666
```

## 7. Tổng Kết Lesson1

Sau Lesson1, cần nắm được:

- Node.js giúp chạy JavaScript ngoài browser.
- Terminal là nơi hiển thị kết quả khi dùng `console.log()`.
- Node.js dùng `global` thay cho `window`.
- Có thể dùng core module có sẵn bằng `require()`.
- `os` dùng để lấy thông tin hệ điều hành.
- `path` dùng để xử lý đường dẫn file và thư mục.
- `__dirname` và `__filename` là biến global hữu ích trong Node.js.
- CommonJS dùng `require()` để import module.
- CommonJS dùng `exports` hoặc `module.exports` để export module.
- Có thể chia code thành nhiều file để dễ quản lý và tái sử dụng.

# Lesson 2: File System Trong Node.js

## 1. Tổng Quan Về Module `fs`

`fs` là core module có sẵn trong Node.js, dùng để làm việc với file và thư mục trên máy tính.

Trong Lesson2, các file chính đang học là:

```bash
Lesson2/index.js
Lesson2/dir.js
Lesson2/stream.js
```

Chạy từng file bằng lệnh:

```bash
node Lesson2/index.js
node Lesson2/dir.js
node Lesson2/stream.js
```

## 2. Đọc File Với `fs.readFile`

Có thể dùng `fs.readFile()` để đọc nội dung file theo kiểu callback.

```js
const fs = require("fs");
const path = require("path");

fs.readFile(path.join(__dirname, "files", "starter.txt"), "utf8", (err, data) => {
    if (err) throw err;
    console.log(data);
});
```

Ý nghĩa:

- `fs.readFile()`: đọc nội dung file.
- `"utf8"`: giúp dữ liệu đọc ra là text, không phải buffer.
- `path.join()`: nối đường dẫn an toàn hơn so với viết chuỗi thủ công.
- `__dirname`: đường dẫn đến thư mục chứa file hiện tại.

## 3. Ghi, Thêm Và Đổi Tên File

Một số thao tác file đã học:

- `fs.writeFile()`: ghi nội dung vào file, nếu file đã có thì ghi đè.
- `fs.appendFile()`: thêm nội dung vào cuối file.
- `fs.rename()`: đổi tên hoặc di chuyển file.
- `fs.unlink()`: xoá file.

Ví dụ:

```js
fs.writeFile(path.join(__dirname, "files", "reply.txt"), "Nice to meet you", (err) => {
    if (err) throw err;
    console.log("Write complete");
});
```

Khi cần chạy nhiều thao tác nối tiếp nhau, có thể đặt thao tác sau vào callback của thao tác trước để đảm bảo đúng thứ tự.

## 4. Dùng `fs.promises` Với `async/await`

Ngoài callback, Node.js còn hỗ trợ `fs.promises` để làm việc với file theo kiểu Promise.

Trong `Lesson2/index.js`:

```js
const fsPromise = require("fs").promises;
const path = require("path");

const fileOps = async () => {
    try {
        const data = await fsPromise.readFile(
            path.join(__dirname, "files", "starter.txt"),
            "utf-8"
        );

        await fsPromise.unlink(path.join(__dirname, "files", "starter.txt"));
        await fsPromise.writeFile(path.join(__dirname, "files", "promiseWrite.txt"), data);
        await fsPromise.appendFile(path.join(__dirname, "files", "promiseWrite.txt"), "\n\n Nice to meet you");
        await fsPromise.rename(
            path.join(__dirname, "files", "promiseWrite.txt"),
            path.join(__dirname, "files", "promiseComplete.txt")
        );
    } catch (err) {
        console.error(err);
    }
};

fileOps();
```

Ý nghĩa:

- `async`: khai báo một hàm bất đồng bộ.
- `await`: đợi một Promise chạy xong rồi mới chạy tiếp dòng sau.
- `try...catch`: bắt lỗi khi thao tác file bị lỗi.
- `fsPromise.readFile()`: đọc file.
- `fsPromise.writeFile()`: ghi file.
- `fsPromise.appendFile()`: thêm nội dung vào file.
- `fsPromise.rename()`: đổi tên file.
- `fsPromise.unlink()`: xoá file.

Lưu ý: `Lesson2/index.js` đang đọc file `Lesson2/files/starter.txt`. Nếu muốn chạy lại ví dụ này, cần tạo file đó trước.

## 5. Xử Lý Lỗi Với `process.on`

`process` là global object đại diện cho tiến trình Node.js hiện tại.

Trong Lesson2 có sử dụng:

```js
process.on("uncaughtException", err => {
    console.error(`There was an uncaugh error: ${err}`);
    process.exit(1);
});
```

Ý nghĩa:

- `uncaughtException`: bắt lỗi chưa được xử lý bằng `try...catch`.
- `process.exit(1)`: kết thúc chương trình vì có lỗi.
- `process.exit(0)`: kết thúc chương trình bình thường.

## 6. Tạo Và Xoá Thư Mục

Trong `Lesson2/dir.js`, module `fs` được dùng để kiểm tra, tạo và xoá thư mục.

```js
const fs = require("fs");

if (!fs.existsSync("./new")) {
    fs.mkdir("./new", (err) => {
        if (err) throw err;
        console.log("Directory created");
    });
}

if (fs.existsSync("./new")) {
    fs.rmdir("./new", (err) => {
        if (err) throw err;
        console.log("Directory removed");
    });
}
```

Ý nghĩa:

- `fs.existsSync(path)`: kiểm tra file hoặc thư mục có tồn tại không.
- `fs.mkdir()`: tạo thư mục mới.
- `fs.rmdir()`: xoá thư mục.

## 7. Stream Trong Node.js

Stream giúp đọc và ghi dữ liệu theo từng phần nhỏ, thay vì đọc toàn bộ file một lần.

Trong `Lesson2/stream.js`:

```js
const fs = require("fs");

const rs = fs.createReadStream("./files/lorem.txt", { encoding: "utf8" });
const ws = fs.createWriteStream("./files/newLorem.txt");

rs.pipe(ws);
```

Ý nghĩa:

- `fs.createReadStream()`: tạo luồng đọc dữ liệu từ file.
- `fs.createWriteStream()`: tạo luồng ghi dữ liệu ra file.
- `pipe()`: chuyển dữ liệu trực tiếp từ read stream sang write stream.

Stream phù hợp khi làm việc với file lớn vì không cần nạp toàn bộ nội dung file vào bộ nhớ cùng lúc.

## 8. Tổng Kết Lesson2

Sau Lesson2, cần nắm được:

- `fs` là core module dùng để thao tác với file và thư mục.
- Có thể đọc file bằng `fs.readFile()`.
- Có thể ghi, thêm, đổi tên và xoá file bằng `writeFile`, `appendFile`, `rename`, `unlink`.
- `fs.promises` giúp viết code bất đồng bộ gọn hơn với `async/await`.
- Nên dùng `try...catch` khi thao tác file bằng Promise.
- `process.on("uncaughtException")` có thể bắt lỗi chưa được xử lý.
- `fs.existsSync()`, `fs.mkdir()` và `fs.rmdir()` dùng để kiểm tra, tạo và xoá thư mục.
- Stream giúp xử lý file theo từng phần nhỏ, hiệu quả hơn khi file lớn.

# Lesson 3: NPM Và Package Trong Node.js

## 1. Tổng Quan Về NPM

NPM là trình quản lý package đi kèm với Node.js. NPM giúp cài đặt, quản lý và chạy các thư viện bên ngoài dự án.

Trong Lesson3, file chính đang học là:

```bash
Lesson3/index.js
```

Chạy file bằng lệnh:

```bash
cd Lesson3
npm start
```

Hoặc chạy trực tiếp bằng Node.js:

```bash
node Lesson3/index.js
```

## 2. File `package.json`

`package.json` là file mô tả thông tin của một project Node.js.

Trong `Lesson3/package.json`:

```json
{
  "name": "lesson3",
  "version": "1.0.0",
  "type": "commonjs",
  "main": "index.js",
  "scripts": {
    "start": "node index",
    "dev": "nodemon"
  },
  "dependencies": {
    "date": "^2.0.6",
    "date-fns": "^4.4.0",
    "uuid": "^14.0.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```

Ý nghĩa:

- `name`: tên project hoặc package.
- `version`: phiên bản hiện tại của project.
- `type`: kiểu module đang dùng, ở đây là CommonJS.
- `main`: file chính của project.
- `scripts`: các lệnh tắt có thể chạy bằng npm.
- `dependencies`: package cần thiết khi chạy ứng dụng.
- `devDependencies`: package dùng trong quá trình phát triển.

## 3. Cài Đặt Package Bên Ngoài

Package bên ngoài là thư viện không có sẵn trong Node.js, cần cài bằng npm trước khi sử dụng.

Ví dụ các package đang dùng trong Lesson3:

- `date-fns`: định dạng ngày giờ.
- `uuid`: tạo id ngẫu nhiên dạng UUID.
- `nodemon`: tự động chạy lại app khi code thay đổi.

Lệnh cài package:

```bash
npm install date-fns uuid
```

Lệnh cài package chỉ dùng khi phát triển:

```bash
npm install nodemon --save-dev
```

Sau khi cài package, npm sẽ tạo hoặc cập nhật:

- `package.json`: lưu thông tin package.
- `package-lock.json`: khóa chính xác version package đã cài.
- `node_modules`: thư mục chứa source code của package.

## 4. Import Package Với `require()`

Vì Lesson3 đang dùng CommonJS nên import package bằng `require()`.

Trong `Lesson3/index.js`:

```js
const { format } = require("date-fns");
const { v4: uuid } = require("uuid");

console.log(format(new Date(), "yyyyyMMdd\tHH:mm:ss"));
console.log("hello");
console.log(uuid());
```

Ý nghĩa:

- `require("date-fns")`: import package `date-fns`.
- `format`: function dùng để format ngày giờ.
- `require("uuid")`: import package `uuid`.
- `v4: uuid`: đổi tên function `v4` thành `uuid` khi import.
- `uuid()`: tạo một UUID mới.

Ví dụ kết quả khi chạy:

```txt
020260730    20:25:24
hello
927f9458-be5b-4b00-b439-c8f157189af5
```

UUID sẽ thay đổi mỗi lần chạy vì nó được tạo ngẫu nhiên.

## 5. Scripts Trong NPM

`scripts` trong `package.json` giúp tạo lệnh ngắn để chạy project.

```json
"scripts": {
  "start": "node index",
  "dev": "nodemon"
}
```

Chạy script `start`:

```bash
npm start
```

Chạy script `dev`:

```bash
npm run dev
```

Lưu ý:

- `npm start` là script đặc biệt nên không cần viết `run`.
- Các script khác như `dev` cần chạy bằng `npm run dev`.
- `nodemon` phù hợp khi đang code vì nó tự restart chương trình khi file thay đổi.

## 6. Tổng Kết Lesson3

Sau Lesson3, cần nắm được:

- NPM dùng để cài đặt và quản lý package trong Node.js.
- `package.json` lưu thông tin project, scripts và danh sách package.
- `package-lock.json` khóa version chính xác của package đã cài.
- `node_modules` chứa code của các package đã cài đặt.
- `dependencies` là package cần cho ứng dụng chạy.
- `devDependencies` là package chỉ cần trong quá trình phát triển.
- Có thể import package bên ngoài bằng `require()`.
- `date-fns` giúp định dạng ngày giờ.
- `uuid` giúp tạo id ngẫu nhiên.
- `scripts` giúp chạy project bằng các lệnh npm ngắn gọn.

# Lesson 4: Events Và Ghi Log Trong Node.js

## 1. Tổng Quan Về Events

`events` là core module có sẵn trong Node.js, dùng để làm việc với cơ chế sự kiện.

Trong Lesson4, các file chính đang học là:

```bash
Lesson4/index.js
Lesson4/logEvents.js
```

Chạy file bằng lệnh:

```bash
cd Lesson4
npm start
```

Hoặc chạy trực tiếp bằng Node.js:

```bash
node Lesson4/index.js
```

Khi chạy, chương trình sẽ phát một event sau 1 giây và ghi log vào file:

```bash
Lesson4/logs/evenLog.txt
```

## 2. Sử Dụng `EventEmitter`

`EventEmitter` là class dùng để tạo, lắng nghe và phát sự kiện trong Node.js.

Trong `Lesson4/index.js`:

```js
const logEvents = require("./logEvents");
const EventEmitter = require("events");

class MyEmitter extends EventEmitter {};

const myEmmitter = new MyEmitter();

myEmmitter.on("log", (msg) => logEvents(msg));

setTimeout(() => {
    myEmmitter.emit("log", "log event emiited!");
}, 1000);
```

Ý nghĩa:

- `require("events")`: import core module `events`.
- `EventEmitter`: class có sẵn của Node.js để xử lý event.
- `class MyEmitter extends EventEmitter`: tạo class mới kế thừa `EventEmitter`.
- `new MyEmitter()`: tạo object có thể đăng ký và phát event.
- `on("log", callback)`: đăng ký listener cho event tên là `log`.
- `emit("log", message)`: phát event `log` và truyền message vào callback.
- `setTimeout()`: trì hoãn việc phát event sau 1 giây.

## 3. Tách Logic Ghi Log Thành Module Riêng

Trong `Lesson4/logEvents.js`, logic ghi log được tách thành function riêng rồi export ra ngoài.

```js
const { format } = require("date-fns");
const { v4: uuid } = require("uuid");
const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

const logEvents = async (message) => {
    const dateTime = format(new Date(), "yyyyMMdd\tHH:mm:ss\n");
    const logItem = `${dateTime}\t ${uuid()}\t${message}`;
    console.log(logItem);

    try {
        if (!fs.existsSync(path.join(__dirname, "logs"))) {
            await fsPromises.mkdir(path.join(__dirname, "logs"));
        }

        await fsPromises.appendFile(
            path.join(__dirname, "logs", "evenLog.txt"),
            logItem
        );
    } catch (err) {
        console.error(err);
    }
};

module.exports = logEvents;
```

Ý nghĩa:

- `format(new Date(), "yyyyMMdd\tHH:mm:ss\n")`: format thời gian hiện tại.
- `uuid()`: tạo id ngẫu nhiên cho từng dòng log.
- `fs.existsSync()`: kiểm tra thư mục `logs` đã tồn tại chưa.
- `fsPromises.mkdir()`: tạo thư mục `logs` nếu chưa có.
- `fsPromises.appendFile()`: thêm nội dung log vào cuối file.
- `path.join()`: nối đường dẫn an toàn.
- `module.exports = logEvents`: export function để file khác dùng được.

## 4. Luồng Hoạt Động Của Lesson4

Luồng chạy chính:

1. `index.js` import function `logEvents`.
2. `index.js` tạo class `MyEmitter` kế thừa `EventEmitter`.
3. Object `myEmmitter` đăng ký listener cho event `log`.
4. Sau 1 giây, `emit()` phát event `log`.
5. Listener nhận message và gọi `logEvents(msg)`.
6. `logEvents()` tạo dòng log gồm thời gian, UUID và message.
7. Dòng log được in ra terminal và ghi thêm vào `logs/evenLog.txt`.

Ví dụ một dòng log:

```txt
20260730    21:10:13
     6d237ea6-9147-4084-a6f4-d46cd2f04c3d    log event emiited!
```

UUID và thời gian sẽ thay đổi mỗi lần chạy.

## 5. `on()` Và `emit()` Khác Nhau Như Thế Nào?

Trong `EventEmitter`, hai method quan trọng nhất là `on()` và `emit()`.

- `on()`: đăng ký việc cần làm khi event xảy ra.
- `emit()`: phát event để các listener đã đăng ký được chạy.

Nếu chỉ có `on()` mà không có `emit()`, callback sẽ không chạy.

Nếu `emit()` một event chưa được đăng ký bằng `on()`, sẽ không có listener nào xử lý event đó.

## 6. Tổng Kết Lesson4

Sau Lesson4, cần nắm được:

- `events` là core module dùng để xử lý sự kiện trong Node.js.
- `EventEmitter` cho phép tạo object có thể lắng nghe và phát event.
- `on()` dùng để đăng ký listener cho event.
- `emit()` dùng để phát event.
- Có thể truyền dữ liệu từ `emit()` vào callback của `on()`.
- Có thể dùng `setTimeout()` để trì hoãn việc phát event.
- Nên tách logic riêng ra module khác để code dễ quản lý.
- `logEvents.js` dùng `date-fns`, `uuid`, `fs.promises` và `path` để tạo log.
- `appendFile()` giúp ghi thêm log mới mà không xóa log cũ.

# Lesson 5: Tạo HTTP Server Bằng Node.js

## 1. Tổng Quan Về HTTP Server

Trong Node.js, có thể dùng core module `http` để tự tạo server mà không cần framework bên ngoài.

Trong Lesson5, các file chính đang học là:

```bash
Lesson5/sever.js
Lesson5/logEvents.js
Lesson5/views/index.html
Lesson5/views/404.html
Lesson5/views/new-page.html
Lesson5/views/subdir/index.html
Lesson5/views/subdir/test.html
```

Chạy server bằng lệnh:

```bash
cd Lesson5
npm start
```

Hoặc chạy bằng nodemon trong lúc phát triển:

```bash
npm run dev
```

Server đang chạy ở port:

```js
const PORT = process.env.PORT || 3500;
```

Sau khi chạy, có thể mở browser tại:

```txt
http://localhost:3500
```

## 2. Tạo Server Với Module `http`

Trong `Lesson5/sever.js`, server được tạo bằng `http.createServer()`.

```js
const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
```

Ý nghĩa:

- `require("http")`: import core module `http`.
- `http.createServer()`: tạo HTTP server.
- `req`: request, chứa thông tin client gửi lên server.
- `res`: response, dùng để gửi dữ liệu từ server về client.
- `req.url`: đường dẫn client đang request, ví dụ `/`, `/new-page.html`, `/data/data.json`.
- `req.method`: HTTP method, ví dụ `GET`, `POST`, `PUT`, `DELETE`.
- `server.listen(PORT)`: mở server và lắng nghe request trên port đã chọn.

## 3. Ghi Log Request Bằng EventEmitter

Lesson5 tiếp tục dùng `EventEmitter` để ghi log, nhưng lần này log có thể ghi vào nhiều file khác nhau.

Trong `Lesson5/sever.js`:

```js
const logEvents = require("./logEvents");
const EventEmitter = require("events");

class MyEmitter extends EventEmitter {};

const myEmmitter = new MyEmitter();

myEmmitter.on("log", (msg, fileName) => logEvents(msg, fileName));
```

Khi có request mới:

```js
myEmmitter.emit("log", `${req.url}\t${req.method}`, "reqLog.txt");
```

Ý nghĩa:

- Mỗi request sẽ được ghi vào `Lesson5/logs/reqLog.txt`.
- Nếu server gặp lỗi, lỗi sẽ được ghi vào `Lesson5/logs/errLog.txt`.
- `emit()` truyền cả message và tên file log vào listener.

## 4. Function `serveFile()`

`serveFile()` là function bất đồng bộ dùng để đọc file và gửi nội dung file về browser.

```js
const serveFile = async (filePath, contentType, response) => {
    try {
        const rawData = await fsPromises.readFile(
            filePath,
            !contentType.includes("image") ? "utf8" : ""
        );

        const data = contentType === "application/json"
            ? JSON.parse(rawData)
            : rawData;

        response.writeHead(
            filePath.includes("404.html") ? 404 : 200,
            { "Content-Type": contentType }
        );

        response.end(
            contentType === "application/json"
                ? JSON.stringify(data)
                : data
        );
    } catch (err) {
        myEmmitter.emit("log", `${err.name}:${err.message}`, "errLog.txt");
        response.statusCode = 500;
        response.end();
    }
};
```

Ý nghĩa:

- `fsPromises.readFile()`: đọc nội dung file.
- File text như HTML, CSS, JS, JSON, TXT được đọc bằng `"utf8"`.
- File image không đọc bằng `"utf8"` vì image là dữ liệu binary.
- `JSON.parse(rawData)`: chuyển JSON string thành JavaScript object.
- `JSON.stringify(data)`: chuyển object về string trước khi gửi về client.
- `response.writeHead(statusCode, headers)`: gửi status code và header.
- `response.end(data)`: kết thúc response và gửi dữ liệu về browser.
- Nếu file là `404.html`, server trả status code `404`.
- Nếu có lỗi khi đọc file, server trả status code `500`.

## 5. Xác Định `Content-Type`

`Content-Type` cho browser biết server đang gửi loại dữ liệu nào.

Trong Lesson5, content type được xác định dựa vào phần mở rộng của URL.

```js
const extension = path.extname(req.url);
let contentType;

switch (extension) {
    case ".css":
        contentType = "text/css";
        break;
    case ".js":
        contentType = "text/javascript";
        break;
    case ".json":
        contentType = "application/json";
        break;
    case ".jpg":
        contentType = "image/jpeg";
        break;
    case ".png":
        contentType = "image/png";
        break;
    case ".txt":
        contentType = "text/plain";
        break;
    default:
        contentType = "text/html";
}
```

Một số ví dụ:

- `/css/style.css` trả về `text/css`.
- `/data/data.json` trả về `application/json`.
- `/img/img1.jpg` trả về `image/jpeg`.
- `/data/data.txt` trả về `text/plain`.
- `/` hoặc `/new-page.html` trả về `text/html`.

## 6. Tạo Đường Dẫn File Từ URL

Server cần chuyển URL từ browser thành đường dẫn file thật trong project.

```js
let filePath = contentType === "text/html" && req.url === "/"
    ? path.join(__dirname, "views", "index.html")
    : contentType === "text/html" && req.url.slice(-1) === "/"
        ? path.join(__dirname, "views", req.url, "index.html")
        : contentType === "text/html"
            ? path.join(__dirname, "views", req.url)
            : path.join(__dirname, req.url);
```

Ý nghĩa:

- Request `/` sẽ trả về `views/index.html`.
- Request `/subdir/` sẽ trả về `views/subdir/index.html`.
- Request `/new-page.html` sẽ trả về `views/new-page.html`.
- Request static file như `/css/style.css` sẽ lấy từ `css/style.css`.
- Request static file như `/data/data.json` sẽ lấy từ `data/data.json`.

## 7. Tự Động Thêm Đuôi `.html`

Trong code có xử lý để user không cần gõ đầy đủ `.html`.

```js
if (!extension && req.url.slice(-1) !== "/") {
    filePath += ".html";
}
```

Ví dụ:

- `/new-page` sẽ được hiểu là `/new-page.html`.
- `/subdir/test` sẽ được hiểu là `/subdir/test.html`.

Điều này giúp URL gọn hơn và thân thiện hơn.

## 8. Kiểm Tra File Tồn Tại, Redirect Và 404

Sau khi tạo `filePath`, server kiểm tra file có tồn tại không.

```js
const fileExits = fs.existsSync(filePath);

if (fileExits) {
    serveFile(filePath, contentType, res);
} else {
    switch (path.parse(filePath).base) {
        case "old-page.html":
            res.writeHead(301, { "Location": "/new-page.html" });
            res.end();
            break;
        case "www-page.html":
            res.writeHead(301, { "Location": "/" });
            res.end();
            break;
        default:
            serveFile(path.join(__dirname, "views", "404.html"), "404.html", res);
    }
}
```

Ý nghĩa:

- `fs.existsSync(filePath)`: kiểm tra file có tồn tại không.
- Nếu file tồn tại, server đọc file và trả về browser.
- Nếu request `/old-page.html`, server redirect sang `/new-page.html`.
- Nếu request `/www-page.html`, server redirect về `/`.
- `301`: status code redirect vĩnh viễn.
- Nếu không có route phù hợp, server trả về trang `404.html`.

## 9. Các Route Có Thể Thử

Sau khi chạy server, có thể thử các URL sau:

```txt
http://localhost:3500/
http://localhost:3500/new-page.html
http://localhost:3500/new-page
http://localhost:3500/subdir/
http://localhost:3500/subdir/test.html
http://localhost:3500/css/style.css
http://localhost:3500/data/data.json
http://localhost:3500/data/data.txt
http://localhost:3500/img/img1.jpg
http://localhost:3500/old-page.html
http://localhost:3500/www-page.html
```

## 10. Tổng Kết Lesson5

Sau Lesson5, cần nắm được:

- Có thể tạo HTTP server bằng core module `http`.
- `req` chứa thông tin request từ client.
- `res` dùng để gửi response từ server về client.
- `req.url` cho biết URL client đang request.
- `req.method` cho biết HTTP method client đang dùng.
- `Content-Type` giúp browser hiểu loại dữ liệu server trả về.
- Có thể dùng `path.extname()` để lấy phần mở rộng của URL.
- Có thể dùng `path.join()` để tạo đường dẫn file an toàn.
- Có thể dùng `fs.existsSync()` để kiểm tra file có tồn tại không.
- Có thể serve HTML, CSS, JSON, TXT và image bằng Node.js thuần.
- `writeHead()` dùng để gửi status code và headers.
- `response.end()` dùng để kết thúc response.
- Status code `200` nghĩa là request thành công.
- Status code `301` nghĩa là redirect.
- Status code `404` nghĩa là không tìm thấy tài nguyên.
- Status code `500` nghĩa là server gặp lỗi khi xử lý request.
- Có thể kết hợp `EventEmitter` với `logEvents()` để ghi request log và error log.

# Lesson 6: Express.js Cơ Bản

## 1. Express.js Là Gì?

Express.js là framework web cho Node.js.

Ở Lesson5, server được tạo bằng module core `http`, nên phải tự xử lý rất nhiều việc:

- Tự kiểm tra `req.url`.
- Tự xác định `Content-Type`.
- Tự đọc file bằng `fs`.
- Tự xử lý redirect.
- Tự xử lý 404.

Với Express, những việc này được viết ngắn gọn hơn bằng route và middleware.

Ví dụ:

```js
app.get("/", (req, res) => {
    res.send("Hello World");
});
```

Ý nghĩa:

- Khi browser gửi request `GET /`, Express sẽ chạy callback này.
- `req` là request từ client.
- `res` là response server gửi về client.

## 2. Cài Và Chạy Express

Trong `Lesson6/package.json`, project dùng Express:

```json
"dependencies": {
    "express": "^5.2.1"
}
```

Các script:

```json
"scripts": {
    "start": "node sever",
    "dev": "nodemon"
}
```

Chạy server:

```sh
cd Lesson6
npm start
```

Hoặc chạy với nodemon:

```sh
npm run dev
```

Nếu sửa code mà browser vẫn hiện kết quả cũ, cần restart server:

```txt
Ctrl + C
npm start
```

## 3. Tạo App Express

Code cơ bản:

```js
const PORT = process.env.PORT || 3500;
const path = require("path");
const express = require("express");
const app = express();
```

Ý nghĩa:

- `express`: import thư viện Express.
- `app`: ứng dụng web Express.
- `path`: module core của Node.js, dùng để tạo đường dẫn file.
- `PORT`: cổng server sẽ chạy, mặc định là `3500`.

Chạy server:

```js
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
```

`app.listen()` nên đặt ở cuối file, sau khi đã khai báo route.

## 4. Route Với `app.get()`

`app.get()` dùng để đăng ký route cho request HTTP method `GET`.

Cú pháp:

```js
app.get(path, handler);
```

Ví dụ:

```js
app.get("/", (req, res) => {
    res.send("Hello World");
});
```

Khi mở:

```txt
http://localhost:3500/
```

Server trả về:

```txt
Hello World
```

## 5. Gửi File HTML Với `res.sendFile()`

`res.sendFile()` dùng để gửi một file về browser.

Ví dụ:

```js
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

Ý nghĩa:

- `__dirname`: đường dẫn tuyệt đối tới folder hiện tại.
- `path.join(...)`: ghép đường dẫn an toàn.
- `res.sendFile(...)`: gửi file HTML về client.

`sendFile()` cần đường dẫn tuyệt đối, nên thường dùng chung với:

```js
path.join(__dirname, "views", "index.html")
```

## 6. Route Cho `/`, `/index` Và `/index.html`

Có thể viết route bằng regex thật:

```js
app.get(/^\/$|\/index(\.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

Route này xử lý được:

```txt
http://localhost:3500/
http://localhost:3500/index
http://localhost:3500/index.html
```

Giải thích regex:

- `^\/$`: khớp chính xác với `/`.
- `|`: hoặc.
- `\/index`: khớp với `/index`.
- `(\.html)?`: phần `.html` có thể có hoặc không.
- `$`: kết thúc URL.

Lưu ý quan trọng:

```js
app.get('^/$|/index.html', ...)
```

Cách trên là string, không phải regex thật. Với Express 5, nên dùng regex thật:

```js
app.get(/^\/$|\/index(\.html)?$/, ...)
```

Hoặc viết dễ hiểu hơn bằng array:

```js
app.get(["/", "/index.html"], (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

## 7. Route Cho Trang Mới

Route cho `new-page.html`:

```js
app.get(/^\/new-page(\.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "new-page.html"));
});
```

Route này xử lý được:

```txt
http://localhost:3500/new-page
http://localhost:3500/new-page.html
```

## 8. Redirect Với `res.redirect()`

Redirect nghĩa là chuyển browser từ URL này sang URL khác.

Ví dụ:

```js
app.get(/^\/old-page(\.html)?$/, (req, res) => {
    res.redirect(301, "/new-page.html");
});
```

Khi mở:

```txt
http://localhost:3500/old-page.html
```

Browser sẽ được chuyển sang:

```txt
http://localhost:3500/new-page.html
```

Ý nghĩa:

- `301`: redirect vĩnh viễn.
- Nếu không truyền status code, Express mặc định dùng `302`.

Ví dụ:

```js
res.redirect("/new-page.html");
```

Cách này tương đương redirect tạm thời với status code `302`.

## 9. Route Handler Và `next()`

Một route có thể có nhiều handler.

Ví dụ:

```js
app.get(/^\/hello(\.html)?$/, (req, res, next) => {
    console.log("attempted to load hello.html");
    next();
}, (req, res) => {
    res.send("Hello World");
});
```

Luồng chạy:

1. Browser request `/hello` hoặc `/hello.html`.
2. Handler thứ nhất chạy và log ra terminal.
3. `next()` được gọi.
4. Express chuyển sang handler tiếp theo.
5. Handler cuối gửi response `"Hello World"`.

Nếu không gọi `next()`, handler phía sau sẽ không chạy.

## 10. Middleware Chain

Có thể tách middleware thành nhiều function riêng:

```js
const one = (req, res, next) => {
    console.log("one");
    next();
};

const two = (req, res, next) => {
    console.log("two");
    next();
};

const three = (req, res) => {
    console.log("three");
    res.send("Finished!");
};
```

Đăng ký route:

```js
app.get(/^\/chain(\.html)?$/, [one, two, three]);
```

Khi mở:

```txt
http://localhost:3500/chain
```

Terminal sẽ log:

```txt
one
two
three
```

Browser nhận:

```txt
Finished!
```

## 11. Serve Static File Với `express.static()`

Nếu muốn browser mở trực tiếp file trong folder như `css`, `data`, `img`, dùng `express.static()`.

Ví dụ:

```js
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/data", express.static(path.join(__dirname, "data")));
app.use("/img", express.static(path.join(__dirname, "img")));
```

Ý nghĩa:

- Request `/css/style.css` sẽ lấy file `Lesson6/css/style.css`.
- Request `/data/data.json` sẽ lấy file `Lesson6/data/data.json`.
- Request `/img/img1.jpg` sẽ lấy file `Lesson6/img/img1.jpg`.

Nếu không có `express.static()`, Express sẽ không tự động serve file tĩnh. Khi đó browser có thể báo:

```txt
Cannot GET /data/data.json
```

## 12. `Cannot GET ...` Nghĩa Là Gì?

Ví dụ browser hiện:

```txt
Cannot GET /index.html
```

Nghĩa là Express đã nhận request `GET /index.html`, nhưng không tìm thấy route nào khớp với URL đó.

Các nguyên nhân thường gặp:

- Chưa khai báo route `/index.html`.
- Viết regex dưới dạng string thay vì regex thật.
- Chưa restart server sau khi sửa code.
- Đang chạy nhầm folder hoặc nhầm file server.
- File HTML tồn tại, nhưng chưa có route hoặc static middleware để gửi file đó.

Ví dụ route cụ thể:

```js
app.get("/index.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

Ví dụ route regex:

```js
app.get(/^\/$|\/index(\.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

## 13. Các URL Có Thể Thử

Với route trong Lesson6, có thể thử:

```txt
http://localhost:3500/
http://localhost:3500/index
http://localhost:3500/index.html
http://localhost:3500/new-page
http://localhost:3500/new-page.html
http://localhost:3500/old-page
http://localhost:3500/old-page.html
http://localhost:3500/hello
http://localhost:3500/hello.html
http://localhost:3500/chain
http://localhost:3500/chain.html
```

Nếu đã thêm `express.static()` thì có thể thử thêm:

```txt
http://localhost:3500/css/style.css
http://localhost:3500/data/data.json
http://localhost:3500/data/data.txt
http://localhost:3500/img/img1.jpg
```

## 14. Tổng Kết Lesson6

Sau Lesson6, cần nắm được:

- Express giúp tạo web server ngắn gọn hơn core module `http`.
- `app.get()` dùng để đăng ký route cho method `GET`.
- `req` là request từ client.
- `res` là response gửi về client.
- `res.send()` dùng để gửi text hoặc HTML đơn giản.
- `res.sendFile()` dùng để gửi file.
- `path.join(__dirname, ...)` giúp tạo đường dẫn tuyệt đối an toàn.
- Có thể dùng regex thật trong route Express.
- Không nên nhầm regex thật `/.../` với string `'...'`.
- `res.redirect()` dùng để chuyển hướng URL.
- `next()` dùng để chuyển request sang handler tiếp theo.
- Middleware chain chạy theo thứ tự.
- `express.static()` dùng để serve static file như CSS, JSON, TXT và image.
- `Cannot GET ...` nghĩa là chưa có route hoặc middleware nào xử lý URL đó.

# Lesson 7: Middleware Và CORS Trong Express.js

## 1. Tổng Quan Lesson7

Lesson7 tiếp tục dùng Express, nhưng tập trung nhiều hơn vào middleware.

Trong Lesson7, các file chính đang học là:

```bash
Lesson7/sever.js
Lesson7/middleware/logEvents.js
Lesson7/middleware/errorHandler.js
Lesson7/public/css/style.css
Lesson7/public/text/data.txt
Lesson7/public/img/img1.jpg
Lesson7/views/index.html
Lesson7/views/new-page.html
Lesson7/views/404.html
```

Chạy server:

```bash
cd Lesson7
npm start
```

Hoặc chạy với nodemon:

```bash
npm run dev
```

Server chạy ở port:

```js
const PORT = process.env.PORT || 3500;
```

Sau khi chạy, có thể mở:

```txt
http://localhost:3500
```

## 2. Middleware Là Gì?

Middleware là function chạy ở giữa request và response.

Khi client gửi request tới server, Express có thể cho request đi qua nhiều middleware trước khi tới route handler cuối cùng.

Cú pháp đăng ký middleware:

```js
app.use(middlewareFunction);
```

Ví dụ trong `Lesson7/sever.js`:

```js
app.use(logger);
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
```

Ý nghĩa:

- `logger`: custom middleware tự viết để ghi log request.
- `cors(corsOptions)`: middleware xử lý CORS.
- `express.urlencoded()`: đọc dữ liệu form HTML.
- `express.json()`: đọc dữ liệu JSON.
- `express.static()`: phục vụ file tĩnh trong thư mục `public`.

Thứ tự middleware rất quan trọng vì Express chạy middleware từ trên xuống dưới.

## 3. Custom Middleware Logger

Trong `Lesson7/middleware/logEvents.js`, function `logger` được dùng để ghi log mỗi request.

```js
const logger = (req, res, next) => {
    logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, "reqLog.txt");
    console.log(`${req.method}  ${req.path}`);
    next();
};
```

Ý nghĩa:

- `req.method`: HTTP method, ví dụ `GET`, `POST`, `PUT`, `DELETE`.
- `req.headers.origin`: origin gửi request tới server.
- `req.url`: URL client đang request.
- `logEvents(..., "reqLog.txt")`: ghi log request vào file `reqLog.txt`.
- `next()`: cho request đi tiếp sang middleware hoặc route tiếp theo.

Nếu quên gọi `next()`, request có thể bị đứng lại và browser không nhận được response.

## 4. Tách Logic Log Thành Module Riêng

Function `logEvents` chịu trách nhiệm tạo nội dung log và ghi vào file.

```js
const logEvents = async (message, logName) => {
    const dateTime = format(new Date(), "yyyyMMdd\tHH:mm:ss");
    const logItem = `${dateTime}\t${uuid()}\t${message}\n`;

    try {
        if (!fs.existsSync(path.join(__dirname, "..", "logs"))) {
            await fsPromises.mkdir(path.join(__dirname, "..", "logs"));
        }

        await fsPromises.appendFile(
            path.join(__dirname, "..", "logs", logName),
            logItem
        );
    } catch (err) {
        console.error(err);
    }
};
```

Ý nghĩa:

- `date-fns`: format thời gian log.
- `uuid`: tạo id riêng cho từng dòng log.
- `fs.existsSync()`: kiểm tra thư mục `logs` đã tồn tại chưa.
- `fsPromises.mkdir()`: tạo thư mục `logs` nếu chưa có.
- `fsPromises.appendFile()`: ghi thêm log mới vào cuối file.
- `path.join(__dirname, "..", "logs")`: đi từ thư mục `middleware` ra thư mục cha rồi vào `logs`.

Cuối file export nhiều function:

```js
module.exports = { logger, logEvents };
```

Khi import:

```js
const { logger } = require("./middleware/logEvents");
```

Hoặc:

```js
const { logEvents } = require("./logEvents");
```

## 5. CORS Là Gì?

CORS là viết tắt của Cross-Origin Resource Sharing.

CORS quyết định website từ origin nào được phép gọi request tới server.

Ví dụ origin:

```txt
http://127.0.0.1:5500
http://localhost:3500
https://www.yoursite.com
```

Trong Lesson7 có dùng package `cors`:

```js
const cors = require("cors");
```

Trong `Lesson7/package.json`, `cors` được khai báo trong `dependencies`:

```json
"dependencies": {
    "cors": "^2.8.6",
    "date": "^2.0.6",
    "date-fns": "^4.4.0",
    "express": "^5.2.1",
    "uuid": "^14.0.1"
}
```

## 6. Cấu Hình CORS Với Whitelist

Whitelist là danh sách origin được phép gọi tới server.

```js
const whiteList = [
    "https://www.yoursite.com",
    "http://127.0.0.1:5500",
    "http://localhost:3500"
];
```

`corsOptions` dùng để kiểm tra request origin:

```js
const corsOptions = {
    origin: (origin, callback) => {
        if (whiteList.indexOf(origin) !== -1 || !origin) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    optionsSuccessStatus: 200
};
```

Ý nghĩa:

- Nếu `origin` nằm trong `whiteList`, request được phép đi tiếp.
- Nếu `!origin`, request vẫn được phép, thường gặp khi gõ URL trực tiếp trên browser, dùng Postman, curl hoặc same-origin request.
- Nếu origin không nằm trong whitelist, server tạo lỗi `Not allowed by CORS`.
- `optionsSuccessStatus: 200` trả status `200` cho preflight request thành công.

Đăng ký middleware CORS:

```js
app.use(cors(corsOptions));
```

## 7. Built-in Middleware Của Express

Express có sẵn một số middleware hay dùng.

### `express.urlencoded()`

```js
app.use(express.urlencoded({ extended: false }));
```

Middleware này đọc dữ liệu gửi từ form HTML có content type:

```txt
application/x-www-form-urlencoded
```

Sau khi parse, dữ liệu nằm trong:

```js
req.body
```

Ý nghĩa `extended: false`:

- Chỉ parse dữ liệu form đơn giản.
- Phù hợp với các form cơ bản.
- Nếu dùng `extended: true`, Express có thể parse object hoặc array phức tạp hơn.

### `express.json()`

```js
app.use(express.json());
```

Middleware này đọc dữ liệu JSON gửi từ client có content type:

```txt
application/json
```

Sau khi parse, dữ liệu cũng nằm trong:

```js
req.body
```

## 8. Serve Static File Từ Thư Mục `public`

Trong Lesson7, file tĩnh được đặt trong thư mục `public`.

```js
app.use(express.static(path.join(__dirname, "public")));
```

Ý nghĩa:

- Express tự tìm file trong thư mục `Lesson7/public`.
- Không cần viết route riêng cho từng file CSS, TXT hoặc image.
- Tên thư mục `public` không xuất hiện trên URL.

Ví dụ:

```txt
Lesson7/public/css/style.css
Lesson7/public/text/data.txt
Lesson7/public/img/img1.jpg
```

Có thể truy cập bằng URL:

```txt
http://localhost:3500/css/style.css
http://localhost:3500/text/data.txt
http://localhost:3500/img/img1.jpg
```

## 9. Route Trong Lesson7

Route trang chủ:

```js
app.get(/^\/$|\/index(.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});
```

Route này xử lý:

```txt
/
/index
/index.html
```

Route trang mới:

```js
app.get(/^\/new-page(.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "new-page.html"));
});
```

Route redirect:

```js
app.get(/^\/old-page(.html)?$/, (req, res) => {
    res.redirect(301, "/new-page.html");
});
```

Ý nghĩa:

- `/old-page` hoặc `/old-page.html` sẽ chuyển sang `/new-page.html`.
- `301` là redirect vĩnh viễn.
- Nếu không truyền status code, Express mặc định redirect `302`.

## 10. Route Handler Và Middleware Chain

Route `/hello` có nhiều handler:

```js
app.get(/^\/hello(\.html)?$/, (req, res, next) => {
    console.log("attempted to load hello.html");
    next();
}, (req, res) => {
    res.send("Hello World");
});
```

Luồng chạy:

1. Request vào `/hello` hoặc `/hello.html`.
2. Handler đầu tiên log ra terminal.
3. `next()` chuyển request sang handler tiếp theo.
4. Handler cuối gửi response `"Hello World"`.

Middleware chain:

```js
const one = (req, res, next) => {
    console.log("one");
    next();
};

const two = (req, res, next) => {
    console.log("two");
    next();
};

const three = (req, res) => {
    console.log("three");
    res.send("Finished!");
};

app.get(/^\/chain(\.html)?$/, [one, two, three]);
```

Khi mở:

```txt
http://localhost:3500/chain
```

Terminal sẽ in:

```txt
one
two
three
```

Browser nhận:

```txt
Finished!
```

## 11. Bắt Route Không Tồn Tại Với `app.all()`

Sau các route chính, Lesson7 dùng `app.all()` để bắt những request không khớp route nào.

```js
app.all("/{*splat}", (req, res) => {
    res.status(404);

    if (req.accepts("html")) {
        res.sendFile(path.join(__dirname, "views", "404.html"));
    } else if (req.accepts("json")) {
        res.json({ error: "404 Not Found" });
    } else {
        res.type("txt").send("404 Not Found");
    }
});
```

Ý nghĩa:

- `app.all()`: xử lý tất cả HTTP method như `GET`, `POST`, `PUT`, `DELETE`.
- `/{*splat}`: wildcard route trong Express 5, dùng để khớp các URL chưa được xử lý.
- `res.status(404)`: đặt status code là không tìm thấy tài nguyên.
- `req.accepts("html")`: nếu client nhận HTML, server trả về file `404.html`.
- `req.accepts("json")`: nếu client nhận JSON, server trả về object JSON.
- `res.type("txt").send(...)`: nếu không phải HTML hoặc JSON, server trả về text thường.

Phần này giúp server trả 404 rõ ràng hơn thay vì để browser hiện:

```txt
Cannot GET /ten-route-khong-ton-tai
```

Lưu ý: nên dùng `else if` sau nhánh HTML để mỗi request chỉ nhận một response.

## 12. Error Handling Middleware

Error handling middleware là middleware chuyên xử lý lỗi.

Trong Express, middleware xử lý lỗi có 4 tham số:

```js
(err, req, res, next)
```

Trong `Lesson7/middleware/errorHandler.js`:

```js
const { logEvents } = require("./logEvents");

const errorHandler = (err, req, res, next) => {
    logEvents(`${err.name}: ${err.message}`, "errLog.txt");
    console.error(err.stack);
    res.status(500).send(err.message);
};

module.exports = errorHandler;
```

Ý nghĩa:

- `err`: object lỗi được Express truyền vào.
- `logEvents(..., "errLog.txt")`: ghi lỗi vào file `errLog.txt`.
- `console.error(err.stack)`: in stack trace ra terminal.
- `res.status(500).send(err.message)`: trả lỗi server về client.

Đăng ký error handler:

```js
app.use(errorHandler);
```

Lưu ý: error handling middleware thường đặt sau các route, kể cả route 404, vì nó dùng để bắt lỗi phát sinh từ middleware hoặc route phía trên.

## 13. Thứ Tự Middleware Trong Lesson7

Thứ tự xử lý chính trong `Lesson7/sever.js`:

1. Import package và middleware cần dùng.
2. Tạo app Express bằng `express()`.
3. Chạy custom logger để ghi log request.
4. Chạy CORS middleware để kiểm tra origin.
5. Parse form data bằng `express.urlencoded()`.
6. Parse JSON bằng `express.json()`.
7. Serve static file từ thư mục `public`.
8. Khai báo các route HTML.
9. Khai báo route handler chain.
10. Bắt route không tồn tại bằng `app.all("/{*splat}", ...)`.
11. Đăng ký error handler.
12. Chạy server bằng `app.listen()`.

## 14. Các URL Có Thể Thử

Sau khi chạy Lesson7, có thể thử:

```txt
http://localhost:3500/
http://localhost:3500/index
http://localhost:3500/index.html
http://localhost:3500/new-page
http://localhost:3500/new-page.html
http://localhost:3500/old-page
http://localhost:3500/old-page.html
http://localhost:3500/hello
http://localhost:3500/hello.html
http://localhost:3500/chain
http://localhost:3500/chain.html
http://localhost:3500/css/style.css
http://localhost:3500/text/data.txt
http://localhost:3500/img/img1.jpg
http://localhost:3500/route-khong-ton-tai
```

Khi truy cập các URL trên, request log sẽ được ghi vào:

```txt
Lesson7/logs/reqLog.txt
```

Nếu có lỗi được chuyển tới error handler, lỗi sẽ được ghi vào:

```txt
Lesson7/logs/errLog.txt
```

## 15. Tổng Kết Lesson7

Sau Lesson7, cần nắm được:

- Middleware là function chạy giữa request và response.
- `app.use()` dùng để đăng ký middleware.
- Middleware chạy theo thứ tự từ trên xuống dưới.
- `next()` dùng để chuyển request sang middleware hoặc handler tiếp theo.
- Có thể tự viết custom middleware như `logger`.
- Nên tách middleware ra file riêng để code dễ quản lý.
- `cors` giúp cấu hình origin nào được phép gọi tới server.
- Whitelist dùng để giới hạn các origin được phép truy cập.
- `express.urlencoded()` dùng để parse form data.
- `express.json()` dùng để parse JSON request body.
- `express.static()` dùng để serve file tĩnh từ thư mục `public`.
- File trong `public` được truy cập trực tiếp từ URL mà không cần ghi chữ `public`.
- `app.all()` có thể dùng để bắt mọi HTTP method cho route chưa được xử lý.
- `req.accepts()` giúp chọn response phù hợp theo header `Accept` của client.
- Error handling middleware trong Express có 4 tham số: `err`, `req`, `res`, `next`.
- Error handler nên đặt sau các route để bắt lỗi từ các middleware và route phía trước.
- Có thể ghi request log vào `reqLog.txt` và error log vào `errLog.txt`.
