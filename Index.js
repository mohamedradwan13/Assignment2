//Part 1

//Question 1


function showPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

showPath();


//Question 2

const path = require("path");
function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));

//Question 3

const path = require("path");

function buildPath(obj) {
    return path.join(obj.dir, obj.name + obj.ext);
}

const file = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};

console.log(buildPath(file));

//Question 4

const path = require("path");

function getExtension(filePath) {
    return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));

//Question 5

const path = require("path");

function getFileInfo(filePath) {
    const file = path.parse(filePath);

    return {
        Name: file.name,
        Ext: file.ext
    };
}

console.log(getFileInfo("/home/app/main.js"));

//Question 6

const path = require("path");

function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt"));

//Question 7

const path = require("path");

function joinSegments(...segments) {
    return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));

//Question 8

const path = require("path");

function resolvePath(relativePath) {
    return path.resolve(relativePath);
}

console.log(resolvePath("./index.js"));

//Question 9

const path = require("path");   

function joinPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinPaths("/folder1", "folder2/file.txt"));

//Question 10

const fs = require("fs");

function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("File not found");
            return;
        }

        console.log("The file is deleted.");
    });
}

deleteFile("./test.txt");

//Question 11

const fs = require("fs");

function createFolder(folderName) {
    fs.mkdirSync(folderName);
    console.log("Success");
}

createFolder("MyFolder");

//Question 12


const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("start", () => {
    console.log("Welcome event triggered!");
});

eventEmitter.emit("start");

//Question 13

const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

eventEmitter.emit("login", "Ahmed");

//Question 14

const fs = require("fs");

function readFile() {
    const content = fs.readFileSync("./notes.txt", "utf8");
    console.log("The file content =>", content);
}

readFile();

//Question 15

const fs = require("fs");

function writeFile(path, content) {
    fs.writeFile(path, content, (err) => {
        if (err) {
            console.log("Error writing file");
            return;
        }

        console.log("File saved successfully.");
    });
}

writeFile("./async.txt", "Async save");

//Question 16

const fs = require("fs");

function checkDirectory(path) {
    console.log(fs.existsSync(path));
}

checkDirectory("./MyFolder");

//Question 17

const os = require("os");

function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getSystemInfo());

//Question 18

const fs = require("fs");

function readFileInChunks(filePath) {
    const stream = fs.createReadStream(filePath, "utf8");

    stream.on("data", (chunk) => {
        console.log(chunk);
    });
}

readFileInChunks("./big.txt");

//Question 19

const fs = require("fs");

function copyFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);

    readStream.pipe(writeStream);

    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });
}

copyFile("./source.txt", "./dest.txt");

//Question 20

const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(source, destination) {
    pipeline(
        fs.createReadStream(source),
        zlib.createGzip(),
        fs.createWriteStream(destination),
        (err) => {
            if (err) {
                console.log("Error compressing file");
            } else {
                console.log("File compressed successfully");
            }
        }
    );
}

compressFile("./data.txt", "./data.txt.gz");

//----------------------------------

//Part 2

const http = require("http");

const server = http.createServer((req, res) => {
    res.end("Hello");
});

server.listen(3000, () => {
    console.log("Server started");
});

const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // =========================
    // 1) POST /user
    // =========================
    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                const users = JSON.parse(data);

                const emailExists = users.find(
                    (user) => user.email === newUser.email
                );

                if (emailExists) {
                    res.end(JSON.stringify({
                        message: "Email already exists."
                    }));
                    return;
                }

                newUser.id = users.length + 1;

                users.push(newUser);

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    () => {
                        res.end(JSON.stringify({
                            message: "User added successfully."
                        }));
                    }
                );

            });

        });

    }

    // =========================
    // 2) PATCH /user/:id
    // =========================
    else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedData = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                const users = JSON.parse(data);

                const user = users.find((u) => u.id === id);

                if (!user) {
                    res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                    return;
                }

                if (updatedData.name) user.name = updatedData.name;
                if (updatedData.age) user.age = updatedData.age;

                if (updatedData.email) {

                    const emailExists = users.find(
                        (u) =>
                            u.email === updatedData.email &&
                            u.id !== id
                    );

                    if (emailExists) {
                        res.end(JSON.stringify({
                            message: "Email already exists."
                        }));
                        return;
                    }

                    user.email = updatedData.email;
                }

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    () => {
                        res.end(JSON.stringify({
                            message: "User updated successfully."
                        }));
                    }
                );

            });

        });

    }

    // =========================
    // 3) DELETE /user/:id
    // =========================
    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        fs.readFile("users.json", "utf8", (err, data) => {

            const users = JSON.parse(data);

            const newUsers = users.filter(user => user.id !== id);

            if (users.length === newUsers.length) {
                res.end(JSON.stringify({
                    message: "User ID not found."
                }));
                return;
            }

            fs.writeFile(
                "users.json",
                JSON.stringify(newUsers, null, 2),
                () => {
                    res.end(JSON.stringify({
                        message: "User deleted successfully."
                    }));
                }
            );

        });

    }

    // =========================
    // 4) GET /user
    // =========================
    else if (req.method === "GET" && req.url === "/user") {

        fs.readFile("users.json", "utf8", (err, data) => {

            if (err) {
                res.end(JSON.stringify({
                    message: "Error reading file."
                }));
                return;
            }

            res.end(data);

        });

    }

    // =========================
    // 5) GET /user/:id
    // =========================
    else if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        fs.readFile("users.json", "utf8", (err, data) => {

            const users = JSON.parse(data);

            const user = users.find((u) => u.id === id);

            if (!user) {
                res.end(JSON.stringify({
                    message: "User not found."
                }));
                return;
            }

            res.end(JSON.stringify(user, null, 2));

        });

    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: "Route not found."
        }));
    }

});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});