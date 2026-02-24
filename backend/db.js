const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/rccfoods';

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    // Fetch food_items
    const foodItemsCollection = mongoose.connection.db.collection('food_items');
    const foodItemsData = await foodItemsCollection.find({}).toArray();
    global.food_items = foodItemsData;

    // Fetch foodCategory
    const foodCategoryCollection = mongoose.connection.db.collection('foodCategory');
    const foodCategoryData = await foodCategoryCollection.find({}).toArray();
    global.foodCategory = foodCategoryData;

    console.log("Data fetched successfully");

  } catch (err) {
    console.log('Error:', err);
  }
};

module.exports = mongoDB;
 