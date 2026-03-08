
import React from "react"
import { booksData } from "../data/books"
import { Link } from "react-router-dom"


const Books = () => {

    const firstFiveImages = booksData.slice(0, 5)
    return (
        <>
            <div className="proTitle">
                <h2>Books</h2>
            </div>
            <div className="proSection">

                {
                    firstFiveImages.map((item) => (
                        <div key={item.id} className="imgBox">
                            <Link to="/books">
                            
                            <img className="proImage" src={item.image} alt={item.model}></img>
</Link>
                        </div>
                    ))
                }

            </div>
        </>
    )
}


export default Books