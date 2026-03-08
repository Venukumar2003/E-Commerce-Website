

import React from "react";
import { watchData } from "../data/watch";
import { Link } from "react-router-dom";


const Watch = () => {
    const firstFiveImages = watchData.slice(0, 5)



    return (

        <>

            <div className="proTitle">
                <h2>Watches</h2>
            </div>



            <div className="proSection">

                {
                    firstFiveImages.map((item) => (

                        <div key={item.id} className="imgBox">
                            <Link to="/watches">
                             <img className="proImage" src={item.image} alt={item.model} />
                            </Link>
                           
                        </div>

                    ))
                }

            </div>

        </>
    )
}

export default Watch;