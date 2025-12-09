const { unlink } = require("node:fs/promises");
const { writeFile } = require("node:fs");
const { EventEmitter } = require("node:events");
const fs = require("fs");
const path = require("path");
let filePath = "";
// 1
const curFilePath = __filename;
console.log(`Current file path: ${curFilePath}`);

// 2
const nameFilePath = (filePath) => {
  return filePath.split("/").pop();
};
console.log(nameFilePath(curFilePath));

// 3
const obj = { dir: "/folder", name: "app", ext: ".js" };
const formatFilePath = (obj) => {
  return `${obj.dir}/${obj.name}${obj.ext}`;
};
console.log(formatFilePath(obj));

// 4
filePath = "/docs/readme.md";
const parseFilePathExtension = (filePath) => {
  return filePath.split("/")[2].split(".")[1];
};
console.log(parseFilePathExtension(filePath));

// 5
filePath = "/home/app/main.js";
let filename = filePath.substring(filePath.lastIndexOf("/") + 1);
console.log(filename);

// 6
function isAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolute("/home/app/main.js")); // true
console.log(isAbsolute("docs/readme.md")); // false

// 7
let arr = ["src", "components", "App.js"];
console.log(arr.join("/"));

// 8
let absPath = path.resolve("./main.js");
console.log(`Absolute path: ${absPath}`);

// 9
let path1 = "/folder1";
let path2 = "folder2/file.txt";
console.log(path1 + "/" + path2);

// 10 , 11
filePath = path.resolve("./file.txt");
writeFile(filePath, "", (err) => {
  if (err) {
    console.error("Error creating the file:", err);
  } else {
    console.log("File created successfully!");
  }
});
async function deleteFile(filePath) {
  try {
    await unlink(filePath);
    console.log("The file has been deleted successfully!");
  } catch (error) {
    console.error("Error deleting the file:", error);
  }
}
setTimeout(() => {
  deleteFile(filePath);
}, 2000);

// 12
const eventEmitter = new EventEmitter();
eventEmitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// 13
let user = "Ahmed";
eventEmitter.on("login", (user) => {
  console.log(`User logged in: ${user}`);
});
eventEmitter.emit("login", user);

// 14
const data = fs.readFileSync(path.resolve("./readSync.txt"), "utf8");
console.log(data);

// 15
fs.writeFile(path.resolve("./writeAsync.txt"), "Async save!", (err) => {
  if (err) {
    console.error("Error writing to file:", err);
  } else {
    console.log("File written successfully!");
  }
});

// 16
const directoryPath = "./notes.txt";
const directoryExists =
  fs.existsSync(directoryPath) && fs.lstatSync(directoryPath).isDirectory();
console.log("Directory exists:", directoryExists);

// 17
const os = require("os");
function getOSInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getOSInfo());
