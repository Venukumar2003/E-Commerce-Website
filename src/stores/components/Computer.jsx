
import React from "react"
import { computerData } from "../data/computers"
import { Link } from "react-router-dom"


const Computer = () => {

    const firstFiveImages = computerData.slice(0, 5)
    return (
        <>


            <div className="proTitle">
                <h2>Compters</h2>
            </div>

            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <Link to="computers">
                            <img className="proImage" src={item.image} alt={item.model}></img>
                            </Link>
                            

                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Computer




// import React from "react"
// import { computerData } from "../data/computers"

// const Computer = () => {

//     const firstFiveImages = computerData.slice(0,5)

//     return(
//         <>
//         <h2>Computers</h2>

//         {
//             firstFiveImages.map((item)=>(
//                 <div key={item.id}>
//                     <img src={item.image} alt={item.model} width="200px" />
//                 </div>
//             ))
//         }
//         </>
//     )
// }

// export default Computer