import React from 'react'


let headingTitle = "This is was a title place"
let weekNum = 1 + " Weeks ago ";
let para = "The Paragraphs module in Drupal offers editors a component-driven architecture for building pages with flexibility and ease. Since 2015, Morpht has been at the forefront of developing innovative approaches to site building using Paragraphs."

let imgUrl = 'https://images.unsplash.com/photo-1754851348758-564daaf750e4?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

function ImageBox() {
  return (
    <div className='box text-center'>
        <img className='w-full' src={imgUrl} alt="" />
        <span className='py-2 block md:text-1xl sl:text-xl'>{ weekNum}</span>
        <h2 className='text-2xl bold py-2 md:text-1xl sl:text-xl'>{headingTitle}</h2>
        <p>{para}</p>

    </div>
  )
}

export default ImageBox