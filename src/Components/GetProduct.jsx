import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GetProducts = () => {
    //hooks
    const[products,setProducts] = useState([])//empty array .. to handle the data from the backend
    const[loading,setLoading] = useState("")
    const[error,setError] = useState("")
    const navigate = useNavigate()//Navigation from one component to another
    //Images URL
    const image_URL = "https://stacykiboko.alwaysdata.net/static/images/"
    //function to get the products
    const getproducts = async () =>{
        setLoading("...Please wait as page loads...")
        try{
            //Connect to our backend API
            const response = await axios.get("https://stacykiboko.alwaysdata.net/api/get_products_details")
            console.log(response.data)
            setProducts(response.data)//Updating the products hook with the data from the backend(from the response)
            //after getting the data reset the loading hook
            setLoading("")
        }catch(error){
            setLoading("")
            setError("An error has occured")
        }
    }
useEffect(()=>{
    getproducts()       
},[])//Empty dependancy to ensure our functions runs only once when the component renders/mounts
    return(
        <div className="row">
            <h3 className="display-4 mt-3">Available Products</h3>
            {loading}
            {error}
            {products.map((product)=>(
                
                <div className="text-center col-md-3 mb-4">
                {/* Card with equal size */}
                <div className="card shadow">
                    <img src={image_URL + product.product_photo} alt="images"  className="product_img"/>
                    <div className="card-body">
                        <h5 className="mt-2">{product.product_name}</h5>
                        <p className="text-muted">{product.product_description}</p>
                        <b className="text-warning">{product.product_cost} KES</b>
                        <button className="btn btn-dark mt-2 w-100"
                        onClick={() =>navigate('/mpesapayment',{state:{product}})}
                        >Buy Now</button>
                    </div>
                </div>
            </div>
    ))}
        </div>
    )
}

export default GetProducts