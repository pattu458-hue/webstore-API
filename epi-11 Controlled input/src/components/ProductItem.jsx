import React from "react";
import ProductDetails from "./ProductDetails";

const ProductItem = ({ product }) => {
  return (
    <div>
      <h2>Displaying Product Item</h2>
      <ProductDetails
        deepName={product.name}
        deepPrice={product.price}
        deepDescription={product.description}
      />
    </div>
  );
};

export default ProductItem;