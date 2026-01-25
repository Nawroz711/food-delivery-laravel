import { useState } from "react"
import axiosClient from "../../../axiosClient"
import { toast } from "sonner"
import Categories from "./Categories"

export default function Create() {

  const [errors, setErrors] = useState({})

  const [categoryName, setCategoryName] = useState("")

  const handleCreate = async (e) => {
    e.preventDefault()
    setErrors({})

    if (!categoryName) {
      toast.warning('Please add category name')
      return false;
    }

    try {
      const res = await axiosClient.post("/food-category-create", {
        categoryName,
      })
      if (res.status == 201) {
        setCategoryName("")
        toast.success("Food category created successfully 🎉")
      }


    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors)

        // show first validation error in toast
        const firstError = Object.values(err.response.data.errors)[0][0]
        toast.error(firstError)
      } else {
        toast.error("Something went wrong")
      }
    }
  }

  return (
    <div className="mt-12">
      <div>
        <span className="text-primary font-bold">Create Food Category</span>
      </div>

      <div>
        {/* create form */}
        <div>
          <form
            onSubmit={handleCreate}
            className="text-normal mt-8 text-center mx-auto inline-grid"
          >
            <input
              onChange={(e) => setCategoryName(e.target.value)}
              value={categoryName}
              type="text"
              placeholder="Category Name"
              className="border px-4 py-2 w-[25vw] rounded"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name[0]}</p>}

            <button className="bg-primary hover:opacity-80 text-white font-medium py-2 mt-6 rounded">
              Create
            </button>
          </form>

        </div>
        {/* food categoryies */}
        <div className="mt-8">
          <Categories />
        </div>
      </div>
    </div>
  )
}
