import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slices/productSlices";
import wishlistReducer from "./slices/wishlistSlices";
import cartReducer from "./slices/cartSlices";
import orderReducer from "./slices/orderSlices";
import collectionReducer from "./slices/collectionSlices";
import categoryReducer from "./slices/categorySlices";
import discountReducer from "./slices/discountSlices";
import deliveryReducer from "./slices/deliverySlice";
import userReducer from "./slices/userSlices";
import registerReducer from "./slices/registerSlices";
import countReducer from "./slices/countSlices";

export const store = configureStore({
  reducer: {
    product: productReducer,
    wishlist: wishlistReducer,
    cart: cartReducer,
    order: orderReducer,
    collection: collectionReducer,
    category: categoryReducer,
    discount: discountReducer,
    delivery: deliveryReducer,
    user: userReducer,
    register: registerReducer,
    count: countReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
