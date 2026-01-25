
// eslint-disable-next-line react/prop-types
export default function FoodCategory({data}) {
  return (
    // eslint-disable-next-line react/prop-types
    <div className="inline px-4 py-4 text-white mx-1 rounded cursor-pointer text-base bg-red-600 mt-4 w-full">{data.category_name}</div>
  )
}
