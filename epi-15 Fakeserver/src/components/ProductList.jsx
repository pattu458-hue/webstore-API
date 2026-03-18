import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import useFetch from "../hooks/useFetch";

const ProductList = () => {

  let { products, error, isLoading } = useFetch("https://fakestoreapi.com/products");

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error : {error}</h2>;
  }

  return (
    <div>
      <h1>Product List</h1>

      <section className="products">
        {products.map((product) => (

          <Card key={product.id} style={{ width: "18rem" }} className="product">

            <center>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ width: "9rem", height: "12rem" }}
              />
            </center>

            <Card.Body>
              <Card.Title>{product.title}</Card.Title>

              <Card.Text style={{ height: "200px", overflow: "auto" }}>
                {product.description}
              </Card.Text>
            </Card.Body>

            <Card.Footer style={{display:"flex",justifyContent:"space-evenly"}}>
              <Card.Text>${product.price}</Card.Text>
              <Button variant="primary">Add to Cart</Button>
            </Card.Footer>

          </Card>

        ))}
      </section>

    </div>
  );
};

export default ProductList;