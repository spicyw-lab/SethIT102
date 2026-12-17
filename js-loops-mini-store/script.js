// This creates an array of items in the store inventory
const inventory = ["Milk", "Eggs", "Bread", "Butter", "Cheese", "Yogurt", "Juice", "Cereal", "Protein20", "Salmon"];
console.log("Store Inventory:");

// The counter starts at 0 and the loop continues as long as i is less than the length of the inventory array. When i reaches the length, the loop stops executing.
for (let i = 0; i < inventory.length; i++) {
    // Logs each item in the array with a number in front of it, starting from 1.
    console.log(`${i + 1}. ${inventory[i]}`);
    // i++ in the loop header adds 1 to the counter after each pass, moving to the next item.
}