import {
    createContext,
    useState,
} from "react";

export const WishlistContext =
    createContext();

function WishlistProvider({
    children,
}) {
    const [wishlist, setWishlist] =
    useState([]);

    const addToWishlist = (book) => {
    setWishlist((prev) => [
        ...prev,
        book,
    ]);
    };

    return (
    <WishlistContext.Provider
        value={{
        wishlist,
        addToWishlist,
        }}
    >
        {children}
    </WishlistContext.Provider>
    );
}

export default WishlistProvider;