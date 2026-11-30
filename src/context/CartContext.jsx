import { createContext, useContext, useState } from "react";

const CartCtx = createContext(null);

export const useCart = () => {
    const ctx = useContext(CartCtx);
    if (!ctx) {
        throw new Error("useCart must be used within CartProvider");
    }
    return ctx;
};

export const CartProvider = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prev) => {
            const found = prev.find((item) => item.id === product.id);
            if (found) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const increaseQty = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
        );
    };

    const decreaseQty = (id) => {
        setCartItems((prev) => {
            const updated = prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
            );
            return updated.filter((item) => item.quantity > 0);
        });
    };

    const clearCart = () => setCartItems([]);

    const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    const totalNumberOfItems = cartItems.length;

    return (
        <CartCtx.Provider
            value={{
                isCartOpen,
                openCart: () => setIsCartOpen(true),
                closeCart: () => setIsCartOpen(false),
                cartItems,
                addToCart,
                removeFromCart,
                increaseQty,
                decreaseQty,
                clearCart,
                totalAmount,
                totalNumberOfItems,
            }}
        >
            {children}
        </CartCtx.Provider>
    );
};
