import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import orderService from "../services/orderService";

const MyOrders = () => {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response =
                await orderService.getMyOrders();

            setOrders(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadInvoice = async (orderId) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/invoices/${orderId}`,
                {
                    method: "GET",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                const error = await response.text();
                console.log(response.status);
                console.log(error);
                throw new Error(error);
            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = `Invoice-${orderId}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Invoice download failed:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-20">
                    Loading...
                </div>
                <Footer />
                <MobileBottomNav />
            </>
        );
    }

    return (
    <>
        <Navbar />

        <div className="text-md p-4 text-gray-500 flex flex-wrap items-center gap-2">
            <span onClick={() => navigate("/")} className="hover:text-orange-500 cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">My Orders</span>
        </div>

        <div className="bg-gray-50 min-h-screen py-4">
            <div className="max-w-7xl mx-auto px-4">

                <h1 className="text-3xl font-bold mb-8">
                    My Orders
                </h1>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <h2 className="text-2xl font-semibold">
                            No Orders Found
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Start shopping to place your first order.
                        </p>

                    </div>
                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
                            >

                                {/* Header */}

                                <div className="bg-orange-500 text-white px-5 py-4">

                                    <div className="flex justify-between items-center">

                                        <div>

                                            <h2 className="font-bold text-lg">
                                                Order #{order.orderNumber}
                                            </h2>

                                            <p className="text-sm text-orange-100">
                                                {new Date(
                                                    order.createdAt
                                                ).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                })}
                                            </p>

                                        </div>

                                        <div className="text-right">

                                            <p className="text-xl font-bold">
                                                ₹{order.totalAmount}
                                            </p>

                                            <p className="text-sm">
                                                {order.totalItems} Item{order.totalItems > 1 ? "s" : ""}
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                {/* Products */}

                                <div className="py-1">

                                    {order.items.map((item, index) => (

                                        <div key={index} className="flex gap-4 px-2 py-2 items-center">
                                            <img
                                                src={
                                                    item.image?.url ||
                                                    "https://via.placeholder.com/100"
                                                }
                                                alt={item.name}
                                                className="w-32 h-40 rounded-xl object-cover flex-shrink-0"
                                            />

                                            <div className="flex-1 flex justify-between items-start">

                                                <div>

                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-xl font-semibold leading-7 break-words">
                                                            {item.name}
                                                        </h3>
                                                    </div>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Premium Fashion Collection
                                                    </p>

                                                </div>

                                                <div className="flex flex-col gap-4 mt-5 text-base">

                                                    <div className="mx-1.5 flex gap-3">
                                                        <p>
                                                            <span className="text-gray-500">
                                                                Size:
                                                            </span>{" "}
                                                            <span className="font-medium">
                                                                {item.size}
                                                            </span>
                                                        </p>

                                                    <p>
                                                        <span className="text-gray-500">
                                                            Qty:
                                                        </span>{" "}
                                                        <span className="font-semibold">
                                                            {item.quantity}
                                                        </span>
                                                    </p>

                                                    <p>
                                                        <span className="text-gray-500">
                                                            Color:
                                                        </span>{" "}
                                                        <span className="font-semibold capitalize">
                                                            {item.color}
                                                        </span>
                                                    </p>
                                                </div>

                                                <div className="text-right mr-3">

                                                <p className="font-bold text-3xl">
                                                    ₹{item.price}
                                                </p>

                                                <p className="text-sm text-gray-400 line-through">
                                                    ₹{item.mrp}
                                                </p>

                                                <p className="text-green-600 font-semibold mt-2">
                                                    {Math.round(
                                                        ((item.mrp - item.price) /
                                                            item.mrp) *
                                                            100
                                                    )}
                                                    % OFF
                                                </p>

                                            </div>

                                                </div>

                                            </div>

                                            

                                        </div>

                                    ))}

                                </div>

                                {/* Footer */}

                                <div className="p-5">

                                    <div className="p-2 flex flex-wrap justify-between">

                                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                                            {order.payment.method}
                                        </span>

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                order.payment.status === "Paid"
                                                    ? "bg-green-100 text-green-700"
                                                    : order.payment.status === "Pending"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {order.payment.status}
                                        </span>

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                order.orderStatus === "Delivered"
                                                    ? "bg-green-100 text-green-700"
                                                    : order.orderStatus === "Cancelled"
                                                    ? "bg-red-100 text-red-700"
                                                    : order.orderStatus === "Shipped"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : order.orderStatus === "Packed"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}
                                        >
                                            {order.orderStatus}
                                        </span>

                                    </div>

                                    <div className="mt-4 ml-10 grid grid-cols-2 gap-6 text-sm">

                                        <div>
                                            <p className="text-gray-500">
                                                Subtotal
                                            </p>

                                            <p className="font-semibold">
                                                ₹{order.subtotal}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-gray-500">
                                                Discount
                                            </p>

                                            <p className="font-semibold text-green-600">
                                               - ₹{order.totalDiscount}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-gray-500">
                                                Delivery
                                            </p>

                                            {order.deliveryCharge === 0 ? (
                                                <span className="text-green-600 font-semibold">
                                                    FREE
                                                </span>
                                            ) : (
                                                `₹${order.deliveryCharge}`
                                            )}
                                        </div>

                                        <div>
                                            <p className="text-gray-500">
                                                Total
                                            </p>

                                            <p className="font-bold text-lg">
                                                ₹{order.totalAmount}
                                            </p>
                                        </div>

                                    </div>

                                    <button
                                        onClick={() => handleDownloadInvoice(order._id)}
                                        className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
                                    >
                                        Download Invoice
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>
        </div>

        <Footer />

        <MobileBottomNav />
    </>
);
};

export default MyOrders;