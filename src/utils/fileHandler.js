const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/issues.json");

// READ DATA
const readData = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading data:", error);
    return [];
  }
};

// WRITE DATA
const writeData = (data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing data:", error);
  }
};

module.exports = {
  readData,
  writeData,
};