import React,{useState} from "react"
import { furnitureData } from "../data/furniture"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const FurniturePage = () => {

    const [selectedProduct, setselectedProduct] = useState([])
    
        const companyHandler = (mango) => {
            if (selectedProduct.includes(mango)) {
                setselectedProduct(selectedProduct.filter(item => item !== mango))
            } else {
                setselectedProduct([...selectedProduct, mango])
            }
    
        }
    
    
        const filteredProduct = selectedProduct.length === 0 ?
            furnitureData : furnitureData.filter((orange) => selectedProduct.includes(orange.brand))
    



    return (
        <>
            <Navbar />


            <div className="fullpage">

                <div className="pro-selected">
                    {
                        furnitureData.map((apple) => (
                            <div className="pro-input">
                                <label>
                                    <input type="checkbox"
                                        checked={selectedProduct.includes(apple.brand)}
                                        onChange={() => companyHandler(apple.brand)} />
                                    {apple.brand}


                                </label>


                            </div>

                        ))
                    }
                </div>


                <div className="pageSection">
                    {
                        furnitureData.map((item) => {
                            return (
                                <div key={item.id}>

                                    <Link to={`/furniture/${item.id}`}>
                                        <div className="pageImg" >
                                            <img src={item.image} alt="" />

                                        </div>


                                    </Link>

                                    <div className="proModel">
                                        {item.brand}, {item.model}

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

export default FurniturePage