import React from 'react'
import ChildComp from './ChildComp'

const ParentComp = () => {
  return (
    <>
    <h1>Parent Component</h1>
    // props
    <ChildComp name="John Doe" department="Engineering"></ChildComp>


    </>
  )
}

export default ParentComp