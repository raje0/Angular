const fs = require('fs').promises;

async function readMultipleFiles() {
    try {
        const file1Promise = fs.readFile("file1.txt", "utf8");
        const file2Promise = fs.readFile("file2.txt", "utf8");
        const file3Promise = fs.readFile("file3.txt", "utf8");

        const [data1, data2, data3] = await Promise.all([
            file1Promise,
            file2Promise,
            file3Promise
        ]);

        console.log("Contents of file1.txt:");
        console.log(data1);

        console.log("\nContents of file2.txt:");
        console.log(data2);

        console.log("\nContents of file3.txt:");
        console.log(data3);

    } catch (err) {
        console.error("Error reading files:", err);
    }
}

readMultipleFiles();
