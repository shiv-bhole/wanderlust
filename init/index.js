const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({
  accessToken: process.env.MAP_TOKEN,
});
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const initData = require("./data.js");

const MONGO_URL = process.env.ATLASDB_URL;

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB Atlas");
}

const initDB = async () => {
  await main();
  const user = await User.findOne({ username: process.env.WANDERLUST_USER });
  if (!user) {
    throw new Error("User not found. Check your username.");
  }
  const sampleTitles = initData.data.map((listing) => listing.title);

  const existingListings = await Listing.find({
    title: { $in: sampleTitles }
  }).select("title");

  if (existingListings.length > 0) {
    throw new Error("Some sample listings already exist. Seeding stopped.");
  }

  console.log(user._id);
  initData.data = await Promise.all(initData.data.map(async (obj) => {
    const response = await geocodingClient
      .forwardGeocode({
        query: `${obj.location}, ${obj.country}`,
        limit: 1,
      })
      .send();

    const features = response.body.features;

    if (!features || features.length === 0) {
      throw new Error(`Location not found: ${obj.location}, ${obj.country}`);
    }
    return {
      ...obj,
      owner: user._id,
      geometry: features[0].geometry,
    };
  }));

  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB()
  .then(() => {
    console.log("Seeding completed successfully.");
  })
  .catch((err) => {
    console.error("Seeding failed:", err);
  })
  .finally(async () => {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  });