
import React,{useState} from "react"
import { speakerData } from "../data/speakers"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const SpeakerPage = ()=>{


    const [selectedProduct, setselectedProduct] = useState([])
    
        const companyHandler = (mango) => {
            if (selectedProduct.includes(mango)) {
                setselectedProduct(selectedProduct.filter(item => item !== mango))
            } else {
                setselectedProduct([...selectedProduct, mango])
            }
    
        }
    
    
        const filteredProduct = selectedProduct.length === 0 ?
            speakerData : speakerData.filter((orange) => selectedProduct.includes(orange.company))
    
    
    return(
        <>
        <Navbar />

        <div className="fullpage">

            <div className="pro-selected">
                    {
                        speakerData.map((apple) => (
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
                filteredProduct.map((item)=>{
                    return(
                        <div key={item.id}>

                            <Link to={`/speakers/${item.id}`}>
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

export default SpeakerPage