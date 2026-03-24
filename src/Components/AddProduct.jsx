import axios from "axios";
import React, { useState } from "react";

const AddProduct = () => {
    const[productname,setproductname]=useState("")
    const[productdescription,setproductdescription]=useState("")
    const[productcost,setproductcost]=useState("")
    const[productphoto,setproductphoto]=useState("")
    //
    const[loading,setLoading]=useState("")
    const[error,setError]=useState("")
    const[success,setSuccess]=useState("")

    const submit = async(e)=>{
        e.preventDefault()

        setLoading("Please Wait")

        try{
            const data = new FormData()
            data.append('product_name',productname)
            data.append('product_description',productdescription)
            data.append('product_cost',productcost)
            data.append('product_photo',productphoto)

            const response = await axios.post("https://stacykiboko.alwaysdata.net/api/add_product",data)

            setLoading("")
            setSuccess(response.data.message)

            setproductname("")
            setproductdescription("")
            setproductcost("")
            setproductphoto("")
        }catch(error){
            setLoading("")
            setError(error.message)
        }
    }

    return(
        <div className="row justify-content-center mt-4 p-2">
            <div className="col-md-6 card shadow">
                {loading}
                {error}
                {success}
                <h2 className="text-center">Upload Products</h2>
                <form onSubmit={submit}>
                    <input type="text" placeholder="Enter Product Name"
                    className="form-control"
                    required
                    value={productname}
                    onChange={(e) => setproductname(e.target.value)}
                    />
                    <br />
                    {productname}

                    <textarea className="form-control" placeholder="Describe your Product"
                    required
                    value={productdescription}
                    onChange={(e)=>setproductdescription(e.target.value)}></textarea>
                    <br />
                    {productdescription}

                    <input type="number" placeholder="Enter Product Cost"
                    className="form-control"
                    required 
                    value={productcost}
                    onChange={(e)=>setproductcost(e.target.value)}/>
                    {productcost}

                    <br /><b>Browse/Upload product image</b>
                    <input 
                    type="file"
                    className="form-control"
                    required
                    accept="image/*" 
                    onChange={(e) => setproductphoto(e.target.files[0])}/>
                    <br />
                    
                    <input type="submit" value="Upload Product" className="button" />
                </form>
            </div>
        </div>
    )
}

export default AddProduct