import { useState, useEffect } from "react";
import axios from"axios"

function useFetch(URL){

  const [products,setProducts] = useState([])
  const [error,setError] = useState("")
  const [isLoading,setIsLoading] = useState(true)

  useEffect(()=>{

    const fetchData = async () =>{

      try{

        // const response = await fetch(URL)
        let response = await axios.get(URL)
        setProducts(response.data);


        if(response.ok){
          const data = await response.json()
          setProducts(data)
        }
        else{
          throw new Error("Data Not Found")
        }

      }

      catch(err){
        setError(err.message)
      }

      finally{
        setIsLoading(false)
      }

    }

    fetchData()

  },[URL])

  return {products,error,isLoading}

}

export default useFetch