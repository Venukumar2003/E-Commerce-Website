import React, { useState } from "react"
import { mobileData } from "../data/mobiles"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const MobilePage = () => {

    const [selectedProduct, setselectedProduct] = useState([])

    const companyHandler = (mango) => {
        if (selectedProduct.includes(mango)) {
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        } else {
            setselectedProduct([...selectedProduct, mango])
        }

    }


    const filteredProduct = selectedProduct.length === 0 ?
        mobileData : mobileData.filter((orange) => selectedProduct.includes(orange.company))



    return (
        <>
            <Navbar />
            <div className="fullpage">

                <div className="pro-selected">
                    {
                        mobileData.map((mobile) => (
                            <div className="pro-input">
                                <label>
                                    <input type="checkbox"
                                    checked={selectedProduct.includes(mobile.company)}
                                    onChange={() => companyHandler(mobile.company)} />
                                {mobile.company}


                                </label>
                                

                            </div>

                        ))
                    }


                </div>



                <div className="pageSection">
                    {
                        filteredProduct.map((item) => {
                            return (
                                <div key={item.id}>

                                    <Link to={`/mobiles/${item.id}`}>

                                        <div className="pageImg" >
                                            <img src={item.image} alt="" />

                                        </div>

                                    </Link>


                                    <div className="proModel">
                                        {item.company} ,{item.model}

                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>

        </>
    )
}

export default MobilePage