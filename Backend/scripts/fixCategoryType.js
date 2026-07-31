require("dotenv").config();

const mongoose = require("mongoose");

async function run() {
    await mongoose.connect(process.env.MONGO_URI);

    const db = mongoose.connection.db;

    const products = await db.collection("products").find().toArray();

    for (const product of products) {
        if (typeof product.category === "string") {
            await db.collection("products").updateOne(
                { _id: product._id },
                {
                    $set: {
                        category: new mongoose.Types.ObjectId(product.category),
                    },
                }
            );

            console.log("Updated:", product.name);
        }
    }

    console.log("Done");
    process.exit();
}

run();