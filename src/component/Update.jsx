import React ,{useEffect, useState}from "react";
// import axios from "axios";
// import Ussefetch from "./Usecustom";
import { Paper,Grid, Typography, TextField ,Button} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Product from "./Product";


export default function Update() {
   let paper = {
       width: "300px",
       margin: "20px auto",
       padding: "20px",
       // objectfit:"content",
     };
     const [Update, setUpdate] = useState(null)
     let navigate=useNavigate()
   let {id}=useParams();
   useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
    .then(res=>setUpdate(res.data))

   },[])
     let handlechange=(e)=>{
   // console.log(e.target.value);
    let{name,value}=e.target
   let field=name.split("rating.")[1]
      
       if(name.includes("rating.")){
         setUpdate({
           ...Update,
           rating:{
    ...Update.rating ,
    [field]:value
           }
          
   
         })
       }
       else{
       setUpdate({
         ...Update,
         [name]:value
   
       })
      //  setUpdate(" ")
   }
   
    console.log(Update);
     }
    
     let handleUpdate=(e)=>{
    e.preventDefault()
     // console.log("submitted");
       fetch(`http://localhost:3000/products/${id}`,{
         method:"PUT",
         headers:{
           "Content-Type":"application/json"
         },
         body:JSON.stringify(Update)
       })
       .then(()=>{ 
         alert("Data saved succesfully")
        navigate("/product")
       })
   
     }
     if(Update!==null){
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
           Update{" "}
         </Typography>
         <Grid component="form"  onSubmit={handleUpdate} style={{ display: "grid", gap: "10px" }} >
           <TextField
           value={Update.title}
             name="title"
             label="title"
             variant="outlined"
             fullWidth
             onChange={handlechange}
           />
           <TextField
           value={Update.category}
             name="category"
             label="category"
             variant="outlined"
             fullWidth
              onChange={handlechange}
           />
            <TextField
           value={Update.price}
             name="price"
             label="price"
             variant="outlined"
             fullWidth
              onChange={handlechange}
           />
         
         <Grid container spacing={2}>
           <Grid size={6}>
   <TextField
                 value={Update.rating.rate}
                 name="rating.rate"
                 type="number"
                 label="rate"
                 variant="outlined"
                  onChange={handlechange}
                 />
                 <Grid size={6}>
               <TextField
                 value={Update.rating.count}
                 name="rating.count"
                 type="number"
                 label="count"
                 variant="outlined"
                  onChange={handlechange}
                
               />
               </Grid>
           </Grid>
           <Button type="submit" variant="contained" fullWidth  style={{background:"green"}}>
          Save
           </Button>
         </Grid>
         </Grid>
       </Paper>
     ); 
     }
     else{
      <div>
        <h1>Loading...</h1>
      </div>
     }
     
    //  let { data, error, loading } = Ussefetch();
     
  
}
