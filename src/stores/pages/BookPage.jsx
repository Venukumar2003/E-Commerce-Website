


import React,{useState} from "react"
import { booksData } from "../data/books"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

const BookPage = () => {




    const [selectedProduct, setselectedProduct] = useState([])
        
            const companyHandler =(mango)=>{
                if(selectedProduct.includes(mango)){
                    setselectedProduct(selectedProduct.filter(item=>item !== mango))
                }else{
                    setselectedProduct([...selectedProduct,mango])
                }
        
            }
        
        
            const filteredProduct = selectedProduct.length===0 ? 
                  booksData : booksData.filter((orange)=>selectedProduct.includes(orange.category))
        
    
    
    




    return (
        <>
            <Navbar />

            <div className="fullpage">

                <div className="pro-selected">
                    {
                        booksData.map((apple,index) => (
                            <div className="pro-input" key={index}>
                                <label>
                                     <input type="checkbox"
                                    checked={selectedProduct.includes(apple.category)}
                                    onChange={() => companyHandler(apple.category)} />
                                {apple.category}


                                </label>
                               

                            </div>

                        ))
                    }
                </div>






                <div className="pageSection">
                    {
                        filteredProduct.map((item) => {
                            return (
                                <div key={item.id}>

                                    <Link to={`/books/${item.id}`}>
                                        <div className="pageImg" >
                                            <img src={item.image} alt="" />

                                        </div>

                                    </Link>


                                    <div className="proModel">
                                        {item.title} ,{item.author}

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

export default BookPage





