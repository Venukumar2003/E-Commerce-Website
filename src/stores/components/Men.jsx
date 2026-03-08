
import React from "react"
import { menData } from "../data/men"
import { Link } from "react-router-dom"


const Men = () => {

    const firstFiveImages = menData.slice(0, 5)
    return (
        <>

            <div className="proTitle">
                <h2>Mens Wear</h2>
            </div>

            <div className="proSection">

                {
                    firstFiveImages.map((item) => (

                        <div key={item.id} className="imgBox">
                            <Link to="/menWear">
                        
                                <img className="proImage" src={item.image} alt={item.model}></img>
                            </Link>


                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Men