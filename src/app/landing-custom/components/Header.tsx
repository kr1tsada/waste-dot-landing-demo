'use client'

import { useLayoutContext } from '@/context/useLayoutContext'
import Link from 'next/link'
import { useState } from 'react'
import { Button, Container, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle, NavLink } from 'react-bootstrap'
import { TbContrast } from 'react-icons/tb'

const navItems = ['Features', 'CTA']

export default function Header() {
  const { theme, updateSettings } = useLayoutContext()

  const toggleTheme = () => {
    updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' })
  }

  const [isCollapsed, setIsCollapsed] = useState(true)

  return (
    <header>
      <Navbar expand="lg" className="py-2 sticky-top top-fixed" id="landing-navbar">
        <Container>
          <NavbarBrand className="auth-brand mb-0">
            <Link href="/" className="logo-dark">
              <span className="fw-bold fs-4">WasteDot</span>
            </Link>
            <Link href="/" className="logo-light">
              <span className="fw-bold fs-4">WasteDot</span>
            </Link>
          </NavbarBrand>

          <NavbarToggle aria-controls="landing-custom-navbar" onClick={() => setIsCollapsed(!isCollapsed)} />
          <NavbarCollapse in={!isCollapsed} id="landing-custom-navbar">
            <ul className="navbar-nav text-uppercase fw-bold gap-2 fs-sm mx-auto mt-2 mt-lg-0 landing-nav-links">
              {navItems.map((item, idx) => (
                <li className="nav-item" key={idx}>
                  <NavLink className="nav-link fs-xs" href={`#${item.toLowerCase()}`}>
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div>
              <Button variant="link" className="btn-link btn-icon fw-semibold nav-link me-2" type="button" onClick={toggleTheme}>
                <TbContrast className="fs-22" />
              </Button>
              <Link href="/auth-1/sign-up" className="btn btn-sm btn-light">
                Get Started
              </Link>
            </div>
          </NavbarCollapse>
        </Container>
      </Navbar>
    </header>
  )
}
