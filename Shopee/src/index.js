import createItem from "./services/item.js"
import * as cartService from "./services/cart.js"

const mycart = []
const myWishlist = []

console.log('Welcome to the your Shopee Cart!')

const item1 = await createItem('hotwheels ferrari', 20.99, 1)
const item2 = await createItem('hotwheels lamborghini', 39.99, 3)

await cartService.addItem(mycart, item1)
await cartService.addItem(mycart, item2)


await cartService.removeItem(mycart, item2)
await cartService.removeItem(mycart, item2)
//await cartService.removeItem(mycart, item2)

await cartService.displayCart(mycart)



//await cartService.deleteItem(mycart, item2.name)
//await cartService.deleteItem(mycart, item1.name)

await cartService.calculateTotal(mycart)
