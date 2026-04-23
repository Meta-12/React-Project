import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// create context variable
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const currency = '$';
    const delivery_fee = 10;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, SetCartItems] = useState({});
    const navigate = useNavigate();

    const addToCart = async (itemID, size) => {
        if (!size) {
            toast.error('Select Product Size');
            return;
        }

        //Make a copy of state
        let cartData = structuredClone(cartItems);

        if (cartData[itemID]) {  //Does this product already exist in cart?
            if (cartData[itemID][size]) {  //If same size already exists → increase quantity
                cartData[itemID][size] += 1;
            } else {
                cartData[itemID][size] = 1; // Product exists, but size is new → create it
            }
        } else { //Product does NOT exist
            //Create product and size
            cartData[itemID] = {};
            cartData[itemID][size] = 1;
        }

        SetCartItems(cartData);
    }

    // the code where i count the totol of product
    const getCartCount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalAmount += cartItems[items][item];
                    }
                } catch (error) {

                }
            }
        }
        return totalAmount;
    }

    const updateQantity = async (itemId, size, quantity) => {

        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity;

        SetCartItems(cartData);
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfor = products.find((product) => product._id === items)
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalAmount += itemInfor.price * cartItems[items][item];
                    }
                } catch (error) {

                }
            }
        }
        return totalAmount;
    }

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch, cartItems, addToCart, getCartCount, updateQantity, getCartAmount,
        navigate
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;