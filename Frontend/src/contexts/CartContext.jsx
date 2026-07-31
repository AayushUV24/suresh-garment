import {createContext,useContext,useEffect,useState,} from "react";

import cartService from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

const initialCart = {
    items: [],
    totalItems: 0,
    totalMRP: 0,
    totalPrice: 0,
    totalDiscount: 0,
    canCheckout: false,
    unavailableProducts: [],
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(initialCart);

    const [loading, setLoading] = useState(false);

    const { user } = useAuth();

    const fetchCart = async () => {
            try {
                setLoading(true);

                const response = await cartService.getCart();

                setCart({
                    ...response.data,
                    items: response.data.cart?.items || [],
                });
            } catch (error) {
                console.error("Failed to fetch cart:", error);

               setCart(initialCart);   
            } finally {
                setLoading(false);
            }
        };

    const addToCart = async (cartData) => {
            try {
                setLoading(true);

                await cartService.addToCart(cartData);

                await fetchCart();

                return {
                    success: true,
                };
            } catch (error) {
                return {
                    success: false,
                    message:
                        error.response?.data?.message ||
                        "Failed to add product to cart.",
                };
            } finally {
                setLoading(false);
            }
        };  
        
    const updateQuantity = async (itemId, quantity) => {
            try {
                setLoading(true);

                await cartService.updateCartItem(itemId, quantity);

                await fetchCart();

                return {
                    success: true,
                };
            } catch (error) {
                return {
                    success: false,
                    message:
                        error.response?.data?.message ||
                        "Failed to update quantity.",
                };
            } finally {
                setLoading(false);
            }
        };   

    const removeFromCart = async (itemId) => {
            try {
                setLoading(true);

                await cartService.removeCartItem(itemId);

                await fetchCart();

                return {
                    success: true,
                };
            } catch (error) {
                return {
                    success: false,
                    message:
                        error.response?.data?.message ||
                        "Failed to remove item.",
                };
            } finally {
                setLoading(false);
            }
        }; 
        
    const clearCart = async () => {
            try {
                setLoading(true);

                await cartService.clearCart();

                setCart(initialCart);

                return {
                    success: true,
                };
            } catch (error) {
                return {
                    success: false,
                    message:
                        error.response?.data?.message ||
                        "Failed to clear cart.",
                };
            } finally {
                setLoading(false);
            }
        };    

        useEffect(() => {
            if (user) {
                fetchCart();
            } else {
                setCart(initialCart);
            }
        }, [user]);


    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                fetchCart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );

};

export const useCart = () => useContext(CartContext);
