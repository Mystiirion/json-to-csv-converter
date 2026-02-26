const {parseFile} = require("./parser.js");
const {transform} = require("./transformer.js")

const jsonInput = process.argv[2];
const csvOutput = process.argv[3];

//runs parser on jsonInput to get js obj - check file valid, check this check that function blah blah
const data = parseFile(jsonInput);
//then runs the result js obj through transformer.js function
//finally exporter convers the js obj back to json, then convert to csv