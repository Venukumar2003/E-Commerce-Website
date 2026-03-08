



import React from "react"
import { acData } from "../data/ac"
import { Link } from "react-router-dom"


const AC = () => {

    const firstFiveImages = acData.slice(0, 5)
    return (
        <>


            <div className="proTitle">
                <h2>Air Conditioner</h2>
            </div>

            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <Link to="/fridges">
                            <img className="proImage" src={item.image} alt={item.model}></img> 
                            </Link>
                            

                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default AC