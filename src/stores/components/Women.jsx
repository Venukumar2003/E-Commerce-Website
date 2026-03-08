
import React from "react"
import { womanData } from "../data/women"
import { Link } from "react-router-dom"


const Women = () => {

    const firstFiveImages = womanData.slice(0, 5)
    return (
        <>
            <div className="proTitle">
                <h2>Women Wear</h2>
            </div>

            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <Link to="/womenWear">
                             <img className="proImage" src={item.image} alt={item.model}></img>

                            
                            </Link>
                           
                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Women