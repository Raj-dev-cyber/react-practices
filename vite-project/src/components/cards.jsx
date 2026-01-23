import React from 'react'

const Card = (name) => {
  return (
    <>
      <div className='card'>
        
        <h1>Hello i'm {name.user}</h1>
      <h3><b>MY age is {name.age} year old </b><br/>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores eaque suscipit reiciendis placeat eveniet ratione quas nobis necessitatibus quibusdam! Quis odit recusandae sint, assumenda voluptatibus hic, expedita nulla, nam sequi incidunt cum.</h3>
      </div>
    </>
  )
}

export default Card
