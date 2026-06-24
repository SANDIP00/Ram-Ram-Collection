import { createContext } from "react";
import { useState } from "react";

export const ShopContext = createContext();

function Global({ children }) {
//   const shopName = "Ram Ram Collection";
  const [shopName, setShopName] = useState(
    "ram ram collections"
  );

  return (
    <ShopContext.Provider value={{shopName:"ram ram collections"}}>
      {children}
    </ShopContext.Provider>
  );
}

export default Global;