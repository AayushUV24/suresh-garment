import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const AccountDropdown = ({onclose}) => {
    const { user, logout,openLogin } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
            onClose?.();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="w-72 rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">

            {/* Header */}
            <div className="border-b px-5 py-4">
                {user ? (
                    <>
                        <h3 className="text-lg font-semibold text-[#0D1B2A]">
                            Hello, {user.fullName.split(" ")[0]} 👋
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Welcome back to Suresh Garments
                        </p>
                    </>
                ) : (
                    <>
                        <h3 className="text-lg font-semibold text-[#0D1B2A]">
                            Welcome
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Login to access your account
                        </p>

                        <button
                           onClick={openLogin}
                            className="mt-4 w-full rounded-lg bg-[#FF6B00] py-2 text-white font-medium hover:bg-orange-600 transition"
                        >
                            LOGIN / SIGNUP
                        </button>
                    </>
                )}
            </div>

            {/* Menu */}
            <div className="py-2">

                {user && (
                    <>
                        {user.role === "admin" && (
                            <Link
                                to="/admin"
                                onClick={onclose}
                                className="block px-5 py-2 text-sm hover:bg-orange-50"
                            >
                                Dashboard
                            </Link>
                        )}

                        <Link
                            to="/orders"
                            onClick={onclose}
                            className="block px-5 py-2 text-sm hover:bg-orange-100"
                        >
                            My Orders
                        </Link>

                        <Link
                            to="/wishlist"
                            onClick={onclose}
                            className="block px-5 py-2 text-sm hover:bg-orange-100"
                        >
                            Wishlist
                        </Link>

                        <Link
                            to="/address"
                            onClick={onclose}
                            className="block px-5 py-2 text-sm hover:bg-orange-100"
                        >
                            Saved Addresses
                        </Link>
                    </>
               )}
    
                <Link
                    to="/contact"
                    onClick={onclose}
                    className="block px-5 py-2 text-sm hover:bg-orange-100"
                >
                    Contact Us
                </Link>

            </div>

            {user && (
                <>
                    <hr />

                    <button
                        onClick={handleLogout}
                        className="w-full px-5 py-3 text-left text-red-600 hover:bg-red-50"
                    >
                        Logout
                    </button>
                </>
            )}

        </div>
    );
};

export default AccountDropdown;