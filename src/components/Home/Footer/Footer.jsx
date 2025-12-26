import React from 'react'

import "./Footer.css"

export default function Footer() {
  return (
    <>
      <footer className='footer-bg pt-5'>
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className='text-center'>
                <h2 className='text-white'>LOCATION</h2>
                <p className='text-white'>2215 John Daniel Drive</p>
                <p className='text-white'>Clark, MO 65243</p>
              </div>
            </div>
            <div className='col-md-4'>
              <div className='text-center'>
                <h2 className='text-white'>AROUND THE WEB</h2>
                <div className='social-links'>
                    <div>
                      <i class="fa-brands fa-facebook"></i>
                    </div>
                    <div>
                      <i class="fa-brands fa-twitter"></i>
                    </div>
                    <div>
                      <i class="fa-brands fa-pinterest-p"></i>
                    </div>
                    <div>
                      <i class="fa-brands fa-instagram"></i>
                    </div>
                </div>
              </div>
            </div>

            <div className='col-md-4'>
              <div className='text-center text-white'>
                <h2 className=''>ABOUT FREELANCER</h2>
                <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
        </div>
        <div className='copy-right text-center text-white py-2 mt-5'>
          <p className='m-0'>
            Copyright © Your Website 2021
          </p>
        </div>
      </footer>
    </>
  )
}
