import React from 'react'

const ChildComp = ({ name, department }) => { 
  return (
   <>
   <h1>Child Component</h1>
   <h2>Name: {name}</h2>
   <h2>Department: {department}</h2>
   </>
  )
}

export default ChildComp