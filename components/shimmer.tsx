import React, { ReactElement } from 'react'
import ShimmerComponent from './shimmerComponent'

interface IProps {
    isLoading:boolean
    children:ReactElement
    className?:string
    heading?:boolean
}

const Shimmer = ({children,isLoading,className,heading}:IProps) => {
    if(!isLoading) return children
  return (
    <ShimmerComponent />
  )
}

export default Shimmer