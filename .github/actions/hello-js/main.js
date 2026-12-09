const fs = require('fs');
const path = require('path');
const name = process.env.INPUT_NAME;
console.log(`hello ${name}`);
console.log(`GITHUB_ACTION_PATH=${process.env.GITHUB_ACTION_PATH}`);
console.log(`__dirname=${__dirname}`);
const sibling = fs.readFileSync(path.join(__dirname, 'sibling.txt'), 'utf8').trim();
console.log(`sibling.txt says: ${sibling}`);
fs.appendFileSync(process.env.GITHUB_OUTPUT, `greeting=hello ${name} from hello-js\n`);
