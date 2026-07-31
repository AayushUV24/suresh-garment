const PDFDocument = require("pdfkit");
const mongoose = require("mongoose");

const { StatusCodes } = require("http-status-codes");
const Order = require("../models/Order");
const ApiError = require("../utils/ApiError");

const wrapAsync = require("../utils/wrapAsync");

const downloadInvoice = wrapAsync(async (req, res) => {
    const { orderId } = req.params;

    const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,

    }).format(price);

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid order ID."
        );
    }
    const order = await Order.findOne({
        _id: orderId,
        user: req.user._id,
    }).lean();

    if (!order) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Order not found."
        );
    }
    const doc = new PDFDocument({
        size: "A4",
        margins: {
            top: 25,
            bottom: 20,
            left: 40,
            right: 40,
        },
    });
    doc.registerFont(
        "Regular",
        "./fonts/NotoSans-Regular.ttf"
    );

    doc.registerFont(
        "Bold",
        "./fonts/NotoSans-Bold.ttf"
    );
    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        `attachment; filename=${order.orderNumber}.pdf`
    );

    doc.pipe(res);
    const NAVY = "#0D1B2A";
    const ORANGE = "#FF6B00";
    const BLACK = "#000000";
    const GRAY = "#666666";
    const LIGHT_GRAY = "#E5E7EB";
    const GREEN = "#16A34A";
    const BLUE = "#2563EB";

    doc
        .moveTo(40, 40)
        .lineTo(555, 40)
        .strokeColor(ORANGE)
        .lineWidth(2)
        .stroke();
    
    doc
        .font("Bold")
        .fontSize(26)
        .fillColor(NAVY)
        .text("SURESH", 50, 60, {
            continued: true,
        })
        .fillColor(ORANGE)
        .text(" GARMENTS");   
        
    doc
        .font("Bold")
        .fontSize(20)
        .fillColor(NAVY)
        .text("& SAREES CENTER", 50, 95);    
    
    doc
        .font("Regular")
        .fontSize(11)
        .fillColor(GRAY)
        .text("Your Trusted Fashion Destination", 50, 125);    
    
        let contactY = 70;

    doc
        .font("Regular")
        .fontSize(11)
        .fillColor(BLACK);

    doc.text(
        "Maharajganj, Badlapur, Jaunpur, Uttar Pradesh",
        360,
        contactY,
        {
            width: 170,
        }
    );

    contactY = doc.y + 6;

    doc.text("+91 9935921303", 360, contactY);

    contactY = doc.y + 6;

    doc.text("support@sureshgarments.com", 360, contactY);
    
    const dividerY = Math.max(155, doc.y + 20);
    doc
        .moveTo(40,dividerY)
        .lineTo(555, dividerY)
        .strokeColor(ORANGE)
        .lineWidth(1)
        .stroke();

    doc
        .font("Bold")
        .fontSize(24)
        .fillColor(BLACK)
        .text("INVOICE", 230, dividerY+20);

    doc
        .moveTo(40, dividerY+40)
        .lineTo(555, dividerY+40)
        .strokeColor(LIGHT_GRAY)
        .lineWidth(1)
        .stroke();   
    doc
        .font("Bold")
        .fontSize(11)
        .fillColor(BLACK)
        .text("Invoice No:", 50, 210);

    doc
        .font("Regular")
        .text(order.orderNumber, 140, 210);

    doc
        .font("Bold")
        .text("Order No:", 50, 230);

    doc
        .font("Regular")
        .text(order.orderNumber, 140, 230);

    doc
        .font("Bold")
        .text("Invoice Date:", 50, 250);

    const invoiceDate = new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(order.createdAt)); 
    doc
        .font("Regular")
        .text(invoiceDate,140,250);     
    doc
    .font("Bold")
    .text("Payment:", 340, 210);

    doc
        .font("Regular")
        .text(order.payment.method, 430, 210);

    doc
        .font("Bold")
        .text("Status:", 340, 230);

    doc
        .fillColor(
            order.payment.status === "Paid"
                ? GREEN
                : "#D97706"
        )
        .font("Bold")
        .text(order.payment.status, 430, 230);

    doc
        .fillColor(BLACK)
        .font("Bold")
        .text("Order:", 340, 250);

    doc
        .fillColor(BLUE)
        .text(order.orderStatus, 430, 250);

    doc.fillColor(BLACK);
    doc
        .moveTo(40, 280)
        .lineTo(555, 280)
        .strokeColor(LIGHT_GRAY)
        .lineWidth(1)
        .stroke();
    doc
        .font("Bold")
        .fontSize(13)
        .fillColor(NAVY)
        .text("DELIVERY ADDRESS", 50, 300);  
    doc
        .moveTo(50, 320)
        .lineTo(555, 320)
        .strokeColor(LIGHT_GRAY)
        .lineWidth(1)
        .stroke();

    let addressY = 335;   

    doc
        .font("Bold")
        .fontSize(11)
        .fillColor(BLACK)
        .text(order.shippingAddress.fullName, 50, addressY);    
    doc
        .moveDown(0.4)
        .font("Regular")
        .fontSize(10)
        .fillColor(GRAY)
        .text(order.shippingAddress.mobile);
    doc
        .moveDown(0.3)
        .text(order.shippingAddress.addressLine1, {
            width: 230,
        });

    if (order.shippingAddress.addressLine2) {
        doc
            .moveDown(0.3)
            .text(order.shippingAddress.addressLine2, {
                width: 230,
            });
    }  
    
    doc
       .moveDown(0.3)
       .text(
        `${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}`,
        {
            width:230,
        }
    );  

    addressY = doc.y;

    doc
        .moveTo(50, addressY + 15)
        .lineTo(555, addressY + 15)
        .strokeColor(LIGHT_GRAY)
        .lineWidth(1)
        .stroke();

    let tableY = addressY + 25;

    doc
        .font("Bold")
        .fontSize(13)
        .fillColor(NAVY)
        .text("PRODUCTS", 50, tableY);  

    tableY += 20;

    doc
        .rect(50, tableY, 505, 25)
        .fillAndStroke("#F3F4F6", LIGHT_GRAY);

    doc
        .fillColor(BLACK)
        .font("Bold")
        .fontSize(10);

    doc.text("Product", 60, tableY + 8);

    doc.text("Size", 255, tableY + 8);

    doc.text("Color", 310, tableY + 8);

    doc.text("Qty", 385, tableY + 8);

    doc.text("Price", 435, tableY + 8);

    doc.text("Total", 500, tableY + 8); 

    let rowY = tableY + 35;
    for (const item of order.items) {
        doc
            .font("Regular")
            .fontSize(10)
            .fillColor(BLACK);

        doc.text(
            item.name.length > 30
                ? item.name.substring(0, 30) + "..."
                : item.name,
            60,
            rowY,
            {
                width: 170,
            }
        );

        doc.text(item.size, 255, rowY);
        doc.text(item.color || "-", 310, rowY);
        doc.text(String(item.quantity), 390, rowY);
        doc.text(formatPrice(item.price), 435, rowY);
        doc.text(formatPrice(item.price * item.quantity), 500, rowY);

        rowY += 15;
    }
    doc
        .moveTo(50, rowY)
        .lineTo(555, rowY)
        .strokeColor(LIGHT_GRAY)
        .stroke();
    rowY += 15;
    doc
        .font("Regular")
        .fontSize(11)
        .fillColor(BLACK);

    doc.text("Subtotal", 360, rowY);

    doc.text(
        formatPrice(order.subtotal),
        485,
        rowY,
        {
            width: 70,
            align: "right",
        }
    );    
    rowY += 15;

    doc.text("Discount", 360, rowY);

    doc
        .fillColor(GREEN)
        .text(
            `- ${formatPrice(order.totalDiscount)}`,
            485,
            rowY,
            {
                width: 70,
                align: "right",
            }
        );
    rowY += 15;

    doc.fillColor(BLACK);

    doc.text("Delivery", 360, rowY);

    if (order.deliveryCharge === 0) {

        doc
            .fillColor(GREEN)
            .text(
                "FREE ",
                485,
                rowY,
                {
                    width: 70,
                    align: "right",
                }
            );

    } else {

        doc.text(
            formatPrice(order.deliveryCharge),
            485,
            rowY,
            {
                width: 70,
                align: "right",
            }
        );

    }    
    rowY += 18;

    doc
        .moveTo(360, rowY)
        .lineTo(555, rowY)
        .strokeColor(LIGHT_GRAY)
        .stroke();

    rowY += 15;
    doc
        .font("Bold")
        .fontSize(13)
        .fillColor(ORANGE);

    doc.text("GRAND TOTAL", 360, rowY);

    doc.text(
        formatPrice(order.totalAmount),
        465,
        rowY,
        {
            width: 90,
            align: "right",
        }
    );
    rowY += 20;
    doc
        .font("Bold")
        .fontSize(13)
        .fillColor(NAVY)
        .text("PAYMENT DETAILS", 50, rowY);

    rowY += 15;
    doc
        .moveTo(50, rowY)
        .lineTo(555, rowY)
        .strokeColor(LIGHT_GRAY)
        .lineWidth(1)
        .stroke();  

    rowY += 15;
    doc
        .font("Bold")
        .fontSize(10)
        .fillColor(BLACK)
        .text("Payment Method :", 50, rowY);

    doc
        .font("Regular")
        .text(order.payment.method, 170, rowY);   

    rowY += 15;
    doc
        .font("Bold")
        .fillColor(BLACK)
        .text("Payment Status :", 50, rowY);

    doc
        .font("Bold")
        .fillColor(
            order.payment.status === "Paid"
                ? GREEN
                : "#D97706"
        )
        .text(order.payment.status, 170, rowY);

    rowY += 15;
    doc
        .font("Bold")
        .fillColor(BLACK)
        .text("Order Status :", 50, rowY);
    doc
        .fillColor(BLUE)
        .text(order.orderStatus, 170, rowY);  

    rowY += 10;
    doc
        .moveTo(50, rowY)
        .lineTo(555, rowY)
        .strokeColor(LIGHT_GRAY)
        .stroke();

    const footerHeight = 55;
    const footerY = doc.page.height - footerHeight - 25;

    if (rowY > footerY - 20) {
        doc.addPage();
        rowY = 50;
    }

    doc
        .moveTo(50, footerY - 10)
        .lineTo(555, footerY - 10)
        .strokeColor(ORANGE)
        .lineWidth(1)
        .stroke();

    doc
        .font("Bold")
        .fontSize(16)
        .fillColor(ORANGE)
        .text(
            "Thank You For Shopping With Us!",
            50,
            footerY,
            {
                align: "center",
                width: 505,
            }
        );

    doc
        .font("Regular")
        .fontSize(10)
        .fillColor(GRAY)
        .text(
            "Quality Fashion • Trusted Service",
            50,
            footerY + 22,
            {
                align: "center",
                width: 505,
            }
        );
    doc.end();

});

module.exports = {downloadInvoice,};