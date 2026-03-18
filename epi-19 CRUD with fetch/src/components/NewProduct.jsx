import React, { useState } from "react"; // ✅ minimal fix
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField"; 
import Button from "@mui/material/Button";

const NewProduct = () => {
  const paperStyle = {
    width: 400, 
    margin: "20px auto",
    padding: "20px",
  };

  // ✅ state declaration
  let [newProduct, setNewProduct] = useState({
    title: "",
    price: 5005,
    description: "Your perfect pack for everyday use and walks in the forest...",
    category: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: {
      rate: 0,
      count: 0
    }
  });

  // ✅ handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "rating.rate" || name === "rating.count") {
      setNewProduct({
        ...newProduct,
        rating: { 
          ...newProduct.rating, 
          [name.split(".")[1]]: Number(value) 
        }
      });
    } else {
      setNewProduct({ ...newProduct, [name]: value });
    }
  };

  // ✅ handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Product:", newProduct);
    // Axios POST request can go here
  };

  return (
    <Paper elevation={20} style={paperStyle}>
      <Typography variant="h5" gutterBottom>
        Create New Product
      </Typography>

      <Grid
        component="form"
        container
        direction="column"
        spacing={2}
        sx={{ mt: 2 }}
        onSubmit={handleSubmit} // ✅ handle submit
      >
        <Grid item>
          <TextField
            value={newProduct.title}
            name="title"
            label="Title"
            variant="outlined"
            fullWidth
            onChange={handleChange} // ✅ onChange
          />
        </Grid>

        <Grid item>
          <TextField
            value={newProduct.category}
            name="category"
            label="Category"
            variant="outlined"
            fullWidth
            onChange={handleChange} // ✅ onChange
          />
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              value={newProduct.rating.rate}
              name="rating.rate"
              type="number"
              label="Rate"
              variant="outlined"
              fullWidth
              onChange={handleChange} // ✅ onChange
            />
          </Grid>

          <Grid item xs={6}> {/* ✅ Count inside Grid item */}
            <TextField
              value={newProduct.rating.count}
              name="rating.count"
              type="number"
              label="Count"
              variant="outlined"
              fullWidth
              onChange={handleChange} // ✅ onChange
            />
          </Grid>
        </Grid>

        <Grid item>
          <Button type="submit" variant="contained" fullWidth>
            Add
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default NewProduct;