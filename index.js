const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;

function readText(filename) {
  const filePath = path.join(root, filename);
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    throw new Error(`Unable to read package data file "${filename}"`, {
      cause: error,
    });
  }
}

function getSpecification() {
  return readText("README.md");
}

function getRecord() {
  const source = readText("Zapas");
  try {
    const record = JSON.parse(source);
    if (!record || typeof record.entry_id !== "string") {
      throw new Error('Field "entry_id" must be a string');
    }
    return record;
  } catch (error) {
    throw new Error('Invalid package data file "Zapas"', {
      cause: error,
    });
  }
}

function getSourceEmail() {
  return readText("10.eml");
}

module.exports = {
  getSpecification,
  getRecord,
  getSourceEmail,
};
