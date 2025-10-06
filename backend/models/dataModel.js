const fs = require("fs");
const path = require("path");

class DataModel {
  constructor(filename) {
    this.filePath = path.join(__dirname, "../data", filename);
  }

  read() {
    const data = fs.readFileSync(this.filePath, "utf8");
    return JSON.parse(data);
  }

  write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  findById(id) {
    const items = this.read();
    return items.find((item) => item.id === id);
  }

  findOne(query) {
    const items = this.read();
    return items.find((item) => {
      return Object.keys(query).every((key) => item[key] === query[key]);
    });
  }

  create(newItem) {
    const items = this.read();
    items.push(newItem);
    this.write(items);
    return newItem;
  }
}

module.exports = DataModel;
