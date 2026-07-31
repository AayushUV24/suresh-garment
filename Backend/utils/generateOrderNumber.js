const Counter = require("../models/Counter");
const ORDER_PREFIX = "SG";

const generateOrderNumber = async (session) => {
    const counter = await Counter.findByIdAndUpdate(
        "orderNumber",
        {
            $inc: {
                sequence: 1,
            },
        },
        {
            new: true,
            upsert: true,
            session,
        }
    );

    const year = new Date().getFullYear();
    return `${ORDER_PREFIX}${year}${String(counter.sequence).padStart(5, "0")}`;
};

module.exports = generateOrderNumber;