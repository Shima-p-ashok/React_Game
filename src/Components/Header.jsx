import React from 'react'

function Header() {
  return (
    <div>
      <nav className="navbar" style={{ backgroundColor: '#8d426e' }}>
        <div className="container-fluid d-flex align-items-center">
          <a className="navbar-brand d-flex align-items-center text-white" href="#">
            <img 
              src="https://images.squarespace-cdn.com/content/v1/618037d25050485b61e7f62d/271f0feb-c872-4eb6-b918-3e9c8e38443c/Rock+Paper+Scissors+Logo.png" 
              alt="Logo" 
              width="85" 
              height="85" 
              className="d-inline-block align-text-top me-2"
            />
            <span className="h1 mb-0">
              Sto<span className="text-warning">N</span>e Pap
              <span className="text-warning">E</span>r Sciss
              <span className="text-warning">O</span>r
            </span>
          </a>
        </div>
      </nav>
    </div>
  )
}

export default Header
