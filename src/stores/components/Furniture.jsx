
import React from "react"
import { furnitureData } from "../data/furniture"
import { Link } from "react-router-dom"


const Furniture = () => {

    const firstFiveImages = furnitureData.slice(0, 5)
    return (
        <>
            <div className="proTitle">
                <h2>Furniture</h2>
            </div>

            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <Link to="/furniture">
                            <img className="proImage" src={item.image} alt={item.model}></img>
                            
                            </Link>
                            

                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Furniture