import React from "react";
import { mobileData } from "../data/mobiles"
import { Link } from "react-router-dom"; 


const Mobiles = () => {
    const firstFiveImages = mobileData.slice(0, 5)



    return (

        <>

            <div className="proTitle">
                <h2>Mobiles</h2>
            </div>



            <div className="proSection">

                {
                    firstFiveImages.map((item) => (

                        <div key={item.id} className="imgBox">
                            <Link to="/mobiles">
                            <img className="proImage" src={item.image} alt={item.model} />
                            </Link>
                            
                        </div>

                    ))
                }

            </div>

        </>
    )
}

export default Mobiles;





// import React from "react";
// import { mobileData } from "../data/mobiles";

// const Mobiles = () => {
//   return (
//     <div>
//       {mobileData.map((item) => (
//         <div key={item.id}>
//           <img src={item.image} alt={item.model} width="200px" />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Mobiles;