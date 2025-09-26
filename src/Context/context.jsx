import React, {createContext, useCallback, useContext, useState} from 'react';

// creat cart Context
const CartContext = createContext();

// custom hook to use cart context 
export const useCart = () =>{
    const context = useContext(CartContext)
    if(!context)
        throw new Error("useCart must be used within a CartProvider")
    return context
}

// Cart provider Component 
export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);
    const [order, setOrder] = useState({});
    const [showCart, setShowCart] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);

    // Add item to cart
    const addToCart = useCallback((pizza) => {
        setCart(prev => {
            const existingItem = prev.find(item => item.id === pizza.id)
            if(existingItem){
                return prev.map(item => item.id === pizza.id ? {...item, quantity: item.quantity + 1} : item ) 
            }   else {
                return[...prev, {...pizza, quantity: 1}]
            }})    
    }, []);

    //Update item quantity in cart
const updateQuantity = useCallback((pizzaID, change) => {
    setCart(prev => {
        return prev.map(item => {
            if (item.id === pizzaID){
                const newQuantity = item.quantity + change
                return newQuantity <= 0 ? null : {...item, quantity: newQuantity}
            }
            return item
        }).filter(Boolean)
    })
}, [])

// Get total item in cart 
const getItemQuantity = useCallback((pizzaID) => {
    const item = cart.find(item => item.id === pizzaID)
    return item ? item.quantity : 0
}, [cart])

//Get total items
const getTotalItems = useCallback(() => {
    return cart.reduce((total,item) => total + item.quantity, 0)
}, [cart])

// Get total price in cart 
const getTotalPrice = useCallback(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
}, [cart])

// Toggle cart visibility 
const toggleCart = useCallback( () => {
    setShowCart(prev => !prev)
}, [])

const toggleSidebar = useCallback(() =>
    setOpenSidebar(prev => !prev)
, [])

const value = {
    cart,
    setOrder,
    showCart,
    addToCart,
    updateQuantity,
    getItemQuantity,
    getTotalItems,
    getTotalPrice,
    toggleCart,
    toggleSidebar,
    openSidebar,
    setShowCart
}

return<>
    <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>
</>
}