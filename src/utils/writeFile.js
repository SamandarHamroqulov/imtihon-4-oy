const fs = require("node:fs/promises");
const path = require("node:path");

const writeFile = async (filename, data) => {
    await fs.writeFile( path.join( process.cwd(), "db", filename + ".json"), JSON.stringify(data, null, 4) );

    return true
}
module.exports = writeFile