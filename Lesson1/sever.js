//console.log("Hello World")
//How NodeJS differs from Vanilla JS
/**
 * 1.Node runs on a sever - not in a browser
 * 2.The console is the terminal window
 * 3. global object insted of window object
 */
//console.log(global);
//4. Has common core modules 
//5. common js modules instead ES6 modules
//6. Missing some JS APIs like fetch // giờ đã có, chưa có: localStorage, 
//document, windown, alert()

const os = require("os"); // require: nạp, load một module  vào chương trình
const path = require("path");
//const math = require("./math");
const {add,sub,multiply, divide} = require("./math");


//console.log(math.add(2,3))
console.log(add(2,3));
console.log(sub(2,3));
console.log(multiply(2,3));
console.log(divide(2,3));


// console.log(os.type())
// console.log(os.version())
// console.log(os.homedir())
// console.log(__dirname) // __dirname(global var):Đường dẫn (path) đến thư mục chứa file JavaScript hiện tại.
// console.log(__filename)
// console.log(path.dirname(__filename)); //dirname(): lấy thư mục cha của đường dẫn
// console.log(path.basename(__filename));//basenme(): lấy phần cuối của đường dẫn
// console.log(path.extname(__filename));//extname(): lấy đuôi của file
// console.log(path.parse(__filename))// parse(): phân tích một đường dẫn thành nhiều phần