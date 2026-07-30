//Stream    
const fs = require("fs");
//Mở một luồng đọc từ file lorem.txt. Node đọc từng chunk(phần nhỏ dữ liệu)
const rs = fs.createReadStream("./files/lorem.txt", {encoding: "utf8"});
const ws = fs.createWriteStream("./files/newLorem.txt");

// rs.on("data", (dataChunk) => 
//     {
//         ws.write(dataChunk);
//     }
// )
rs.pipe(ws);