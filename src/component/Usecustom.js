import { useState,useEffect } from "react";
import axios from "axios";
import Product from "./Product";



function Ussefetch(url){
    let[data,setProduct]=useState([])
    const [error, seterror] = useState("");
      const [loading, setloading] = useState(true);
    
    useEffect(()=>{
        const handlefetch=async(url)=>{
            // const dat=await fetch("http://localhost:3000/products")
            try{

                let datas=await axios.get(url)
                setdata(Datas.data)
    //             if(dat.ok){
    // const res=await dat.json();
    //         setdata(res)
    //         }
    //  else{
    //             throw new error("the data is not found")
    //         }
                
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
    return{data,error,loading}
}
export default Ussefetch;