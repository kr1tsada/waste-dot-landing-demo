'use client'

import { useState } from 'react'
import { Button, Container, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle, NavLink } from 'react-bootstrap'

const navItems = ['Features', 'CTA']

export default function Header() {
  const [isCollapsed, setIsCollapsed] = useState(true)

  return (
    <header>
      <Navbar expand="lg" className="py-2 sticky-top top-fixed" id="landing-navbar">
        <Container>
          <NavbarBrand className="auth-brand mb-0">
            <a href="/" className="logo-dark">
              <span className="fw-bold fs-4">WasteDot</span>
            </a>
            <a href="/" className="logo-light">
              <span className="fw-bold fs-4">WasteDot</span>
            </a>
          </NavbarBrand>

          <NavbarToggle aria-controls="landing-custom-navbar" onClick={() => setIsCollapsed(!isCollapsed)} />
          <NavbarCollapse in={!isCollapsed} id="landing-custom-navbar">
            <ul className="navbar-nav text-uppercase fw-bold gap-2 fs-sm mx-auto mt-2 mt-lg-0 landing-nav-links">
              {navItems.map((item, idx) => (
                <li className="nav-item" key={idx}>
                  <NavLink className="nav-link fs-18 fw-medium" href={`#${item.toLowerCase()}`}>
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="d-flex gap-2 align-items-center">
              <Button variant="outline-dark" className="rounded-pill btn-sm fw-medium fs-18">
                ติดต่อฝ่ายขาย
              </Button>
              <Button variant="dark" className="rounded-pill btn-sm fw-medium fs-18">
                เข้าสู่ระบบ
              </Button>
            </div>
          </NavbarCollapse>
        </Container>
      </Navbar>
    </header>
  )
}
