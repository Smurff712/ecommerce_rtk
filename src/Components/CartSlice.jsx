import { createSlice } from "@reduxjs/toolkit";

const initialState = {  //initial state of the cart
    cartItems: [],  
}
const CartSlice = createSlice({
    name: "cart",  //name of the slice
    initialState,
    reducers: {
        addItemToCart(state, action) {
            const existingItem = state.cartItems.find(item => item.id === action.payload.id);  //check if item already exists in cart
            if (existingItem) {
                existingItem.quantity += 1;
            }else {
                state.cartItems.push({ ...action.payload, quantity: 1});  //add new item with quantity 1
            }
        },
        removeItemFromCart(state, action) {
            state.cartItems = state.cartItems.filter(item => item.id !== action.payload);  //remove item from cart
        },
        clearCart(state) {
            state.cartItems = [];
        },
        increaseItemQuantity(state, action) {
            const itemToIncrease = state.cartItems.find(item => item.id === action.payload);
            if (itemToIncrease) {
                itemToIncrease.quantity += 1;
            }
        },
        decreaseItemQuantity(state, action) {
            const itemToDecrease = state.cartItems.find(item => item.id === action.payload);
            if (itemToDecrease && itemToDecrease.quantity > 1) {
                itemToDecrease.quantity -= 1;
            }
        }
    }
});

export const {
    addItemToCart,
    removeItemFromCart,
    clearCart,
    increaseItemQuantity,
    decreaseItemQuantity
} = CartSlice.actions;

export default CartSlice.reducer;


