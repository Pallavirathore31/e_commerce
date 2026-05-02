// scripts/hash.js
const bcrypt = require("bcryptjs");
const pw = process.argv[2] || "Ankit@2003";
console.log(bcrypt.hashSync(pw, 10));
