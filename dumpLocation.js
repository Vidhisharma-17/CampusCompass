// dumpLocations.js
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("MONGO_URI missing in .env");
  process.exit(1);
}

const locationSchema = new mongoose.Schema({}, { strict: false, collection: "locations" });
const Location = mongoose.model("LocationDump", locationSchema);

(async () => {
  try {
    await mongoose.connect(uri);
    const docs = await Location.find().lean().exec();
    console.log("Found", docs.length, "locations");
    console.log(JSON.stringify(docs, null, 2));
    await mongoose.disconnect();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
