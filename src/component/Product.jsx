import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "./Product.css"
import { TiShoppingCart } from "react-icons/ti";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import Swal from 'sweetalert2';
import Ussefetch from './Usecustom';


export default function Product() {

  // let{Product,error,loading,setProduct}=Ussefetch(
  //   "http://localhost:4000/products"
  // )
let[data,setdata]=useState([])
const [error, seterror] = useState("");
  const [loading, setloading] = useState(true);
let navigate=useNavigate()
let handledelete=(id)=>{
  axios.delete(`http://localhost:3000/products/${id}`)
  .then(()=>{
  Swal.fire({
  title: "Do you want to save the changes?",
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Save",
  denyButtonText: `Don't save`
}).then((result) => {
  /* Read more about isConfirmed, isDenied below */
  if (result.isConfirmed) Swal.fire("Saved!", "", "success");
  else if (result.isDenied) Swal.fire("Changes are not saved", "", "info");
});
  })
}
useEffect(()=>{
    const handlefetch=async()=>{
        const dat=await fetch("http://localhost:3000/products")
        try{
            if(dat.ok){
const res=await dat.json();
        setdata(res)
        }
 else{
            throw new error("the data is not found")
        }
            
    }
        
    catch(error){
setdata(error.message)        

    }
    finally{
        setloading(false)
    }
    }
    handlefetch();
},[])
if(loading){
    return(
        <div>
            <h1>Loading...</h1>
        </div>
    )
}
else{


  return (
    <div>
     <h1>Product </h1>
     <div className='products'>
     {data.map((da)=>(

     
    <Card style={{ width: '18rem' }} className='Pro'
    key={da.id}
    >
        <center>
              <Card.Img
                variant="top"
               src={da.image} 
                style={{ height: "9rem", width: "9rem" }}
              />
            </center>
      <Card.Body >
        <Card.Title>{da.title}</Card.Title>
        <Card.Text  style={{ overflow: "scroll", height: "100px" }}>
           {da.description}
        </Card.Text>
         <Card.Text>{da.price}</Card.Text>
       
      </Card.Body>
      <Card.Footer
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Button variant="primary"> <TiShoppingCart /></Button>
             <Button variant='secondary'   onClick={()=>{navigate(`/Update/${da.id}`)}}><FaEdit/> </Button>
              <Button variant='danger' onClick={()=>{handledelete(da.id)}}><AiFillDelete/></Button>
            </Card.Footer>
    </Card>
  ))}

  </div>
  {error && <p>{error}</p>}
    </div>
  )
}
}