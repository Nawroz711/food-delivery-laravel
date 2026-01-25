import { useEffect, useState } from "react"
import axiosClient from "../../../axiosClient";

export default function Categories() {

  const [foodCategories, setFoodCategories] = useState()

  const fetchFoodCategories = async () => {
    try {
      await axiosClient.get('/food-categories').then((res) => {
        setFoodCategories(res.data)
      })
    }
    catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    fetchFoodCategories()
  }, [])

  return (
    <div className="">

      {
        foodCategories && foodCategories.map((item, index) => (
          <div key={index} className="inline px-4 m-2 py-1.5 bg-primary text-white  text-base font-medium rounded-full">
            <span>{item?.category_name} <span className="text-sm font-thin border rounded-full px-2 cursor-pointer">Edit</span> <span className="text-sm font-thin border rounded-full px-2 cursor-pointer">Delete</span></span>
          </div>
        ))
      }

    </div>
  )
}
