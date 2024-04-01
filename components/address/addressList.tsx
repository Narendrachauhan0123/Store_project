"use client"

import { useState } from "react"
import AddressForm from "./addressForm"
import DisplayAddress from "./displayAddress"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { SaveAddress } from "./addAddress"
import Shimmer from "../shimmer"
import Empty from "../Empty"
import Bin from '../icons/bin'
import Edit from '../icons/edit'
import AppDialog from "../appDialog"
import AppAlert from "../appAlert"
import api from "api/dynamic"

export default function AddressList({
  addressData,
  onEdit,
  onAddressClick,
  selectedAddress,
  isCheckout,
  showEditAddress,
}: any) {
  const [editAdd, setEditAdd] = useState<number | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const router = useRouter()

  const {
    register: editRegister,
    handleSubmit: handleEditSubmit,
    formState: { errors: editError },
    setValue: setEditValue,
    reset: editReset,
  } = useForm<SaveAddress>()

  const handleOpenDialog = (id: number) => {
    setSelectedId(id)
    setIsDialogOpen(true)
  }
  const handleCloseDialog = () => {
    setIsDialogOpen(false)
  }

  const handleCloseAlert = () => {
    setShowAlert(false)
  }

  const handleOnEdit = async (formData: FormData) => {
    try {
      const res = await onEdit(formData)
      

      if (res) {
        editReset()
        setEditAdd(null)
        router.refresh()
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    }
  }

  const handleDeleteAddress = async (id: number) => {
    console.log(id)
    try {
      const response = await api.delete(`frontend/address/${id}`)
      console.log(response)
      setIsDialogOpen(false)
      router.refresh()
    } catch (error) {
      console.log(error)
    }
  }


  return (
    <>
      <Shimmer isLoading={false} type="address" className="mb-4 w-full">
        <Empty isEmpty={!addressData.length} EmptyComponent={<h1 className="text-2xl">No Saved Address Available</h1>}>
          <div
            className={`${
              isCheckout ? "mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3" : ""
            }`}
          >
            {addressData?.map((data: any, index: number) => {
              return editAdd === data.id ? (
                <AddressForm
                key={index}
                  reset={editReset}
                  errors={editError}
                  register={editRegister}
                  title="Edit Delivery Address"
                  submit={handleOnEdit}
                  defaultValue={true}
                  data={data}
                  isCheckout
                  onClick={()=>{setEditAdd(null); editReset()}}
                />
              ) : (
                <div
                  key={data.id}
                  className={`mb-7 mr-4  rounded-3xl border px-8 pb-12 pt-4 shadow-xl hover:cursor-pointer ${
                    isCheckout ? (selectedAddress === data.id ? "border border-gray-500 bg-blue-100" : "bg-white") : ""
                  }
                    
                  }`}
                  onClick={() => isCheckout && onAddressClick(data.id)}
                >
                  <div className="ml-5 mt-5">
                    <DisplayAddress
                      data={data}
                      deleteICon={<Bin />}
                      deleteOnclick={() => handleOpenDialog(data.id)}
                      editIcon={<Edit />}
                      showEditAddress={showEditAddress}
                      editOnclick={() =>{ setEditAdd(data.id);console.log(data.id)}}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Empty>
      </Shimmer>

      <AppDialog
        isOpen={isDialogOpen}
        onCancel={handleCloseDialog}
        onConfirm={() => handleDeleteAddress(selectedId!)}
      />
      <AppAlert show={showAlert} onClose={handleCloseAlert} message="Address Deleted Successfully" />
    </>
  )
}
