import React from "react"
import { fridgeData } from "../data/fridge"


const Fridge = () => {

    const firstFiveImages = fridgeData.slice(0, 5)
    return (
        <>

            <div className="proTitle">
                <h2>Fridges</h2>
            </div>


            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <img className="proImage" src={item.image} alt={item.model}></img>

                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Fridge
