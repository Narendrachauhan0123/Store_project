import React, { ReactElement } from 'react'
import ShimmerComponent, { ShimmerType } from './shimmerComponent'

interface IProps {
    isLoading:boolean
    children:ReactElement
    type:ShimmerType
    className?:string
    heading?:boolean
}

const Shimmer = ({children,isLoading,type,className,heading}:IProps) => {
    if(!isLoading) return children
  return (
    <ShimmerComponent type={type} className={className} heading={heading}   />
  )
}

export default Shimmer