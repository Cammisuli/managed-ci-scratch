const fs = require('node:fs');

const message = process.env.INPUT_MESSAGE;
console.log(`Node ${process.version} running ${process.env.GITHUB_ACTION_PATH}`);
console.log(`Message: ${message}`);
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- Local Node action got: ${message}\n`);
fs.appendFileSync(process.env.GITHUB_STATE, `started=${new Date().toISOString()}\n`);
