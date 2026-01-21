const fs  = require("node:fs/promises");
const path = require("path");

async function readFile(filename)  {
    
    let data = await fs.readFile(path.join( process.cwd(), "db", filename + ".json" ), "utf-8");
    return JSON.parse(data);
}

module.exports = readFile