import React from 'react'
 import img1 from '../../../assets/port.png'
 import img2 from '../../../assets/port2.png'
 import img3 from '../../../assets/port3.png'
import "./Portfolio.css"
export default function Portfolio() {

  const images = [
    {path: img1 , id:"port1"},
    {path: img2 , id:"port2"},
    {path: img3 , id:"port3"},
    {path: img1 , id:"port4"},
    {path: img2 , id:"port5"},
    {path: img3 , id:"port6"},
  ]

  return (
    <section className='h-auto py-5 text-black '>
      <div className="container">
        <h1 className=" fw-bolder fs-1 text-center">PORTFOLIO COMPONENT</h1>
        <div className="my-3 star-icon text-center">
          <i className="fa-solid fa-star "></i>
        </div>
        <div className="row gy-4">
          {images.map((img) => (
            <React.Fragment key={img.id}>
              <div className='col-md-4'>
                <div className='image-card'>
                  <img src={img.path} className='img-fluid' alt="" />
                  <div data-bs-toggle="modal" data-bs-target={"#" + img.id} className='layer'>
                    <i className="fa-solid fa-plus"></i>
                  </div>
                </div>
              </div>
              <div className="modal fade" id={img.id} tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-body">
                      <img src={img.path} className='img-fluid' alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

