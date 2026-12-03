import { createContext, useState } from "react"
import all_product from '../Components/Assets/all_product'

export const ShopContext = createContext(null)

function getDefaultCart() {
    let cart = {}
    for (let i = 0; i < all_product.length; i++) {
        cart[i] = 0
    }
    return cart
}


function ShopContextProvider(props) {
    const [cartItems, setCartItems] = useState(getDefaultCart())

    function addToCart(itemId) {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        // console.log(cartItems)
    }

    function removeFromCart(itemId) {
        setCartItems((prev) => {
            return {
                ...prev,
                [itemId]: prev[itemId] - 1
            }
        })
    }

    const contextValue = { getTotalCartItems, getTotalCartAmount, all_product, cartItems, addToCart, removeFromCart }

    function getTotalCartAmount() {
        let totalAmount = 0
        console.log(cartItems)
        console.log(all_product)

        // cartItems інформація про кількість товару в кошику
        // all_product міститься масив з інформацією про всі товари нашого інтернет-магазину.

        for (let i = 0; i < all_product.length; i++) {
            if (cartItems[i] > 0) {

                let itemInfo = all_product.find((product) => product.id === i)

                totalAmount = totalAmount + itemInfo.new_price * cartItems[i]
            }
        }
        return totalAmount
    }

    function getTotalCartItems () {
        let totalItem = 0
        for(const item in cartItems){
            if(cartItems[item]>0){
                totalItem = totalItem + cartItems[item]
            }
        }
        return totalItem
    }


    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )

}

export default ShopContextProvider