
import React,{useState} from "react"
import { fridgeData } from "../data/fridge"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const FridgePage = () => {
    const [selectedProduct, setselectedProduct] = useState([])

    const companyHandler = (mango) => {
        if (selectedProduct.includes(mango)) {
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        } else {
            setselectedProduct([...selectedProduct, mango])
        }

    }


    const filteredProduct = selectedProduct.length === 0 ?
        fridgeData : fridgeData.filter((orange) => selectedProduct.includes(orange.company))





    return (
        <>
            <Navbar />

            <div className="fullpage">

                <div className="pro-selected">
                    {
                        fridgeData.map((apple) => (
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
                        filteredProduct.map((item) => {
                            return (
                                <div key={item.id}>

                                    <Link to={`/fridges/${item.id}`}>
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

export default FridgePage



// import React, { useState } from "react"
// import { fridgeData } from "../data/fridge"
// import Navbar from "../components/Navbar"
// import { Link } from "react-router-dom"

// const FridgePage = () => {

//     const [selectedProduct, setSelectedProduct] = useState([])

//     const companyHandler = (brand) => {
//         if (selectedProduct.includes(brand)) {
//             setSelectedProduct(selectedProduct.filter(item => item !== brand))
//         } else {
//             setSelectedProduct([...selectedProduct, brand])
//         }
//     }

//     const filteredProduct =
//         selectedProduct.length === 0
//             ? fridgeData
//             : fridgeData.filter(item => selectedProduct.includes(item.brand))


//     // unique brands
//     const brands = [...new Set(fridgeData.map(item => item.brand))]


//     return (
//         <>
//             <Navbar />

//             <div className="fullpage">

//                 {/* Checkbox Section */}
//                 <div className="pro-selected">
//                     {
//                         brands.map((brand, index) => (
//                             <div className="pro-input" key={index}>
//                                 <label>
//                                     <input
//                                         type="checkbox"
//                                         checked={selectedProduct.includes(brand)}
//                                         onChange={() => companyHandler(brand)}
//                                     />
//                                     {brand}
//                                 </label>
//                             </div>
//                         ))
//                     }
//                 </div>


//                 {/* Products Section */}
//                 <div className="pageSection">
//                     {
//                         filteredProduct.map((item) => (
//                             <div key={item.id}>

//                                 <Link to={`/fridges/${item.id}`}>
//                                     <div className="pageImg">
//                                         <img src={item.image} alt="" />
//                                     </div>
//                                 </Link>

//                                 <div className="proModel">
//                                     {item.brand}, {item.model}
//                                 </div>

//                             </div>
//                         ))
//                     }
//                 </div>

//             </div>
//         </>
//     )
// }

// export default FridgePage