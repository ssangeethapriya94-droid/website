import React ,{useState}from "react";
// import Ussefetch from "./Usecustom";
import { Paper,Grid, Typography, TextField ,Button} from "@mui/material";

export default function NewProduct() {
  let paper = {
    width: "300px",
    margin: "20px auto",
    padding: "20px",
    // objectfit:"content",
  };
  const [product, setproduct] = useState({
 
    "title": " ",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120

    }    
  
  });
  

  let handlechange=(e)=>{
// console.log(e.target.value);
 let{name,value}=e.target
let field=name.split("rating.")[1]
   
    if(name.includes("rating.")){
      setproduct({
        ...product,
        rating:{
 ...product.rating ,
 [field]:value
        }
       

      })
    }
    else{
    setproduct({
      ...product,
      [name]:value

    })
}
 
 console.log(product);
  }
 
  let handleAdd=(e)=>{
 e.preventDefault()
  // console.log("submitted");
    fetch("http://localhost:3000/products",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(product)
    })
    .then(()=>{ 
      alert("Data send succesfully")
    })

  }
  
  // let { data, error, loading } = Ussefetch();
  return (
    // {
    // "id": "1",
    // "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    // "price": 109.95,
    // "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    // "category": "men's clothing",
    // "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    // "rating": {
    //   "rate": 3.9;
    //   "count": 120
    // }
    <Paper elevation={20} style={paper}>
      <Typography variant="h5"  style={{textAlign:"center"}}>{" "}
        Create NewProduct{" "}
      </Typography>
      <Grid component="form"  onSubmit={handleAdd} style={{ display: "grid", gap: "10px" }} >
        <TextField
        value={product.title}
          name="title"
          label="title"
          variant="outlined"
          fullWidth
          onChange={handlechange}
        />
        <TextField
        value={product.category}
          name="category"
          label="category"
          variant="outlined"
          fullWidth
           onChange={handlechange}
        />
         <TextField
        value={product.price}
          name="price"
          label="price"
          variant="outlined"
          fullWidth
           onChange={handlechange}
        />
      
      <Grid container spacing={2}>
        <Grid size={6}>
<TextField
              value={product.rating.rate}
              name="rating.rate"
              type="number"
              label="rate"
              variant="outlined"
               onChange={handlechange}
              />
              <Grid size={6}>
            <TextField
              value={product.rating.count}
              name="rating.count"
              type="number"
              label="count"
              variant="outlined"
               onChange={handlechange}
             
            />
            </Grid>
        </Grid>
        <Button type="submit" variant="contained" fullWidth >
          Add
        </Button>
      </Grid>
      </Grid>
    </Paper>
  );
}
