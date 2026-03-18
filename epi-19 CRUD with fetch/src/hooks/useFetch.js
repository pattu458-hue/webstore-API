import { useState, useEffect } from "react";
import axios from'axios'

function useFetch(URL){

  const [products,setProducts] = useState([])
  const [error,setError] = useState("")
  const [isLoading,setIsLoading] = useState(true)

  useEffect(()=>{

    const fetchData = async ()=>{

      try{

        const response = await fetch(URL)

        const data = await response.json()

        setProducts(data)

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