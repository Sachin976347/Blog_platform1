const mongoose = require("mongoose");
const Blog = require("../models/Blog");
const sampleData = require("./sampleData");

const dbURL = "mongodb://127.0.0.1:27017/BLOGAPP";
async function main() {
  await mongoose.connect(dbURL);
  console.log("MongoDB Connected!");
}

main()
  .then(async () => {
    await Blog.deleteMany({});
    console.log("Old blogs deleted!");

    await Blog.insertMany(sampleData);
    console.log("Sample blogs added!");

    mongoose.connection.close();
  })
  .catch((err) => console.log(err));
