// Declaring variable for current inventory
let currentInventory = 3;
// Declaring variable for target inventory
let targetInventory = 10;

// Logging opening message
console.log("Restocking Milk...");
// While loop to increase current inventory until it reaches target inventory
while (currentInventory < targetInventory) {
    // Incrementing current inventory by 1
    currentInventory++;
    // Logging the current inventory to the console
    console.log(`${currentInventory}`);
}
//Displaying inventory count after full restock
console.log("Inventory restocking complete!");