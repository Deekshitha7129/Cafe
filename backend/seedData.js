require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('./models/item.model');

console.log('🔍 Environment check:');
console.log('MONGO_URL exists:', !!process.env.MONGO_URL);

// Use environment variable or fallback
const MONGO_URL = process.env.MONGO_URL || 'mongodb+srv://Deekshitha7129:Gg8050888878@cluster0.njthhlc.mongodb.net/merncrud?retryWrites=true&w=majority';

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('✅ MongoDB connected successfully!');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// Menu items data
const menuItems = [
  // Hot Coffee
  { itemName: 'Espresso', itemDescription: 'Rich Italian coffee shot', itemPrice: 3.50, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'espresso.jpg' },
  { itemName: 'Americano', itemDescription: 'Espresso with hot water', itemPrice: 4.00, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'coffee-cup.jpg' },
  { itemName: 'Cappuccino', itemDescription: 'Espresso with steamed milk and foam', itemPrice: 4.50, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'cappuccino.jpg' },
  { itemName: 'Latte', itemDescription: 'Smooth espresso with steamed milk', itemPrice: 4.75, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'latte.jpg' },
  { itemName: 'Mocha', itemDescription: 'Chocolate espresso with whipped cream', itemPrice: 5.25, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'mocha.jpg' },
  { itemName: 'Caramel Macchiato', itemDescription: 'Vanilla latte with caramel drizzle', itemPrice: 5.50, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'caramel-macchiato.jpg' },
  { itemName: 'Flat White', itemDescription: 'Ristretto shots with microfoam', itemPrice: 4.75, itemCategory: 'Hot Coffee', itemQty: 50, itemImage: 'flat-white.jpg' },
  // Cold Coffee
  { itemName: 'Iced Coffee', itemDescription: 'Cold brew with ice', itemPrice: 4.25, itemCategory: 'Cold Coffee', itemQty: 50, itemImage: 'iced-coffee.jpg' },
  { itemName: 'Iced Latte', itemDescription: 'Espresso with cold milk and ice', itemPrice: 5.00, itemCategory: 'Cold Coffee', itemQty: 50, itemImage: 'iced-latte.jpg' },
  { itemName: 'Cold Brew', itemDescription: 'Smooth cold-steeped coffee', itemPrice: 4.50, itemCategory: 'Cold Coffee', itemQty: 50, itemImage: 'cold-brew.jpg' },
  // Specialty Drinks
  { itemName: 'Matcha Latte', itemDescription: 'Japanese green tea latte', itemPrice: 5.50, itemCategory: 'Specialty Drinks', itemQty: 50, itemImage: 'matcha-latte.jpg' },
  { itemName: 'Chai Latte', itemDescription: 'Spiced tea with steamed milk', itemPrice: 4.75, itemCategory: 'Specialty Drinks', itemQty: 50, itemImage: 'chai-latte.jpg' },
  { itemName: 'Hot Chocolate', itemDescription: 'Rich chocolate with whipped cream', itemPrice: 4.50, itemCategory: 'Specialty Drinks', itemQty: 50, itemImage: 'hot-chocolate.jpg' },
  { itemName: 'Affogato', itemDescription: 'Espresso over vanilla ice cream', itemPrice: 6.00, itemCategory: 'Specialty Drinks', itemQty: 50, itemImage: 'affogato.jpg' },
  // Pastries
  { itemName: 'Croissant', itemDescription: 'Buttery flaky French pastry', itemPrice: 3.50, itemCategory: 'Pastries', itemQty: 50, itemImage: 'croissant.jpg' },
  { itemName: 'Chocolate Muffin', itemDescription: 'Double chocolate chip muffin', itemPrice: 4.00, itemCategory: 'Pastries', itemQty: 50, itemImage: 'chocolate-muffin.jpg' },
  { itemName: 'Blueberry Scone', itemDescription: 'Fresh baked with berries', itemPrice: 3.75, itemCategory: 'Pastries', itemQty: 50, itemImage: 'blueberry-scone.jpg' },
  { itemName: 'Cinnamon Roll', itemDescription: 'Sweet glazed roll', itemPrice: 4.50, itemCategory: 'Pastries', itemQty: 50, itemImage: 'cinnamon-roll.jpg' },
  // Food
  { itemName: 'Avocado Toast', itemDescription: 'Sourdough with avocado & eggs', itemPrice: 8.50, itemCategory: 'Food', itemQty: 50, itemImage: 'avocado-toast.jpg' },
  { itemName: 'Breakfast Sandwich', itemDescription: 'Egg, cheese, bacon on bagel', itemPrice: 7.50, itemCategory: 'Food', itemQty: 50, itemImage: 'breakfast-sandwich.jpg' },
  { itemName: 'Bagel with Cream Cheese', itemDescription: 'Plain or sesame bagel', itemPrice: 3.00, itemCategory: 'Food', itemQty: 50, itemImage: 'bagel.jpg' },
  { itemName: 'Greek Yogurt Parfait', itemDescription: 'Yogurt, granola, fresh berries', itemPrice: 6.50, itemCategory: 'Food', itemQty: 50, itemImage: 'yogurt-parfait.jpg' }
];

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    let addedCount = 0;
    let skippedCount = 0;
    
    for (const item of menuItems) {
      const existingItem = await Item.findOne({ itemName: item.itemName });
      
      if (!existingItem) {
        await Item.create(item);
        console.log(`✅ Added: ${item.itemName}`);
        addedCount++;
      } else {
        console.log(`⏭️  Skipped: ${item.itemName} (already exists)`);
        skippedCount++;
      }
    }
    
    console.log(`\n🎉 Seeding complete!`);
    console.log(`📦 Added ${addedCount} new items`);
    console.log(`⏭️  Skipped ${skippedCount} existing items`);
    
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
