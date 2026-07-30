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
