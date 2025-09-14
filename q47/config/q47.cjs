const { MongoClient } = require("mongodb");

const dbName = "Application";
const dbUrl = `mongodb://localhost:27017/${dbName}`;
let dbConnection;

const connectToDb = async (callback) => {
  try {
    const client = await MongoClient.connect(dbUrl);
    dbConnection = client.db();
    return callback();
  } catch (error) {
    console.error("CONNECTION ERROR", error);
    return callback(error);
  }
};

const getDB = () => dbConnection;

module.exports = {
  connectToDb,
  getDB,
};
