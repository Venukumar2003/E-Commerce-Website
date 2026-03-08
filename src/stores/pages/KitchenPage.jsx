
import React,{useState} from "react"
import { kitchenData } from "../data/kitchen"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const KitchenPage = () => {



    const [selectedProduct, setselectedProduct] = useState([])

    const companyHandler = (mango) => {
        if (selectedProduct.includes(mango)) {
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        } else {
            setselectedProduct([...selectedProduct, mango])
        }

    }


    const filteredProduct = selectedProduct.length === 0 ?
        kitchenData : kitchenData.filter((orange) => selectedProduct.includes(orange.company))


    return (
        <>
            <Navbar />

            <div className="fullpage">



                <div className="pro-selected">
                    {
                        kitchenData.map((apple) => (
                            <div className="pro-input">
                                <label>
                                    <input type="checkbox"
                                        checked={selectedProduct.includes(apple.company)}
                                        onChange={() => companyHandler(apple.company)} />
                                    {apple.brand}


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

                                    <Link to={`/kitchen/${item.id}`}>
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

export default KitchenPage