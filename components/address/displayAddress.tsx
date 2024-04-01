import React, { ReactElement } from "react"

interface IShowAddress{
    editIcon?:ReactElement
    editOnclick?:()=>void
    deleteICon?:ReactElement
    deleteOnclick?:()=>void
    showEditAddress?:boolean
    data?:any
}

const DisplayAddress = ({editOnclick, data, deleteICon, deleteOnclick, editIcon, showEditAddress}:IShowAddress) => {

  // console.log(data,"address data")
  return (
    <div>
      <div className="flex justify-between ">
        <h3 className="mb-6 md:text-xl lg:text-xl sm:text-2xl font-semibold">Saved Addresses</h3>
        <div>
          <div className="flex items-center justify-center">
            <div className="flex cursor-pointer mr-5 md:mr-2" onClick={editOnclick}>
              {editIcon}
              {showEditAddress && <h3 className="hidden md:block   text-xl font-semibold text-indigo-900">Edit Address</h3>}
            </div>
            <div onClick={deleteOnclick} className="cursor-pointer">
              {deleteICon}
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Name:</span>
          {data.full_name}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Phone:</span>
          {data.phone}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Email</span>
          {data.email}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Address:</span>
          {data.address}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">City:</span>
          {data.city}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">State:</span>
          {data.state}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Zip Code:</span>
          {data.zip_code}
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Country:</span>
          India
        </p>
        <p className="mb-2 flex">
          <span className="w-40 text-gray-500">Country Code:</span>
          +91
        </p>
      </div>
    </div>
  )
}

export default DisplayAddress
