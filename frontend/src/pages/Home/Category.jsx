import { useEffect, useState } from "react"
import axiosClient from "../../axiosClient";
import FoodCategory from "../../components/FoodCategory";

export default function Category() {

  const [foodCategories , setFoodCategories] = useState()

  const fetchFoodCategories = async () => {
    try {
      await axiosClient.get('/food-categories').then((res) => {
        console.log(res.data);
        setFoodCategories(res.data)
      })
    }
    catch(e)
    {
      console.log(e);
    }
  }

  useEffect(() => {
    fetchFoodCategories()
  } , [])

  return (
    <div className="mt-8 flex overflow-x-auto mx-8">

      {
       foodCategories && foodCategories.map((item , index) => (
          <FoodCategory key={index} data={item} />
        )) 
      }

    </div>
  )
}
