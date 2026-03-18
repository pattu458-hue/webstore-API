import React, { useContext } from "react";
import PropTypes from "prop-types";
import { userContext } from "../App";

const ProductDetails = ({
  deepName = "SAMSUNG",
  deepPrice = 2000,
  deepDescription = "12GB RAM with 240GB",
}) => {

  const { user } = useContext(userContext);

  return (
    <section>
      <article>
        <h1>UserName: {user?.uName || "Guest"}</h1>
      </article>

      <h3>{deepName}</h3>
      <p>{deepPrice}</p>
      <p>{deepDescription}</p>
    </section>
  );
};

ProductDetails.propTypes = {
  deepName: PropTypes.string.isRequired,
  deepPrice: PropTypes.number.isRequired,
  deepDescription: PropTypes.string.isRequired,
};

export default ProductDetails;