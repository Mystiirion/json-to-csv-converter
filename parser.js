//file reader --> parse json --> return js obj

const fs = require("fs").promises;

async function parseFile(jsonFile) {
    try {
        const data = await fs.readFileSync(jsonFile);
        return JSON.parse(data); //return js obj
    } catch (err) {
        console.log(err); //in the case json is invalid and theres an error, the program should stop and return the error as console log
    }  
}

module.exports = {parseFile};