'use client'

import { useState } from 'react'
import { Button, Container, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from 'react-bootstrap'
import type { navLinksType } from '../types'

const navItems: navLinksType[] = [
  {
    title: 'ผลิตภัณฑ์',
    links: [
      { name: 'โปรแกรมบัญชีขยะออนไลน์', url: '#' },
      { name: 'ระบบจำแนกประเภทขยะจากภาพด้วย AI', url: '#' },
    ],
  },
  {
    title: 'โซลูชัน',
    links: [
      { name: 'ระบบจัดการระดับเมือง', url: '#' },
      { name: 'เครื่องย่อยเศษอาหาร IoT', url: '#' },
      { name: 'AI ผู้ช่วยคัดแยกสำหรับถังขยะ', url: '#' },
    ],
  },
  {
    title: 'ฟีเจอร์',
    links: [
      { name: 'ฐานข้อมูลขยะตามมาตรฐาน', url: '#' },
      { name: 'บันทึกน้ำหนักผ่าน IoT', url: '#' },
      { name: 'AI วิเคราะห์ภาพขยะ', url: '#' },
      { name: 'วิเคราะห์ข้อมูลและสร้างรายงาน', url: '#' },
      { name: 'ประเมินและเชื่อมต่อระบบ', url: '#' },
    ],
  },
  {
    title: 'เกี่ยวกับ',
    links: [
      { name: 'เวสต์ดอท', url: '#' },
      { name: 'วิจัยและพัฒนา', url: '#' },
      { name: 'ความร่วมมือ', url: '#' },
    ],
  },
]

export default function Header() {
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)

  return (
    <header>
      <Navbar expand="lg" className="py-2 sticky-top top-fixed" id="landing-navbar">
        <Container>
          <NavbarBrand className="auth-brand mb-0">
            <a href="/" className="logo-dark">
              <img src="/images/waste-dot-logo.webp" alt="WasteDot" height={28} />
            </a>
            <a href="/" className="logo-light">
              <img src="/images/waste-dot-logo.webp" alt="WasteDot" height={28} />
            </a>
          </NavbarBrand>

          <NavbarToggle aria-controls="landing-custom-navbar" onClick={() => setIsCollapsed(!isCollapsed)} />
          <NavbarCollapse in={!isCollapsed} id="landing-custom-navbar">
            <ul className="navbar-nav fw-bold gap-4 mx-auto mt-2 mt-lg-0 landing-nav-links">
              {navItems.map((item, idx) => (
                <li key={idx} className="nav-item dropdown" onMouseEnter={() => setOpenDropdown(idx)} onMouseLeave={() => setOpenDropdown(null)}>
                  <a className="nav-link fs-18 fw-medium dropdown-toggle" href="#" role="button">
                    {item.title}
                  </a>
                  <ul className={`dropdown-menu${openDropdown === idx ? ' show' : ''}`}>
                    {item.links.map((link, i) => (
                      <li key={i}>
                        <a className="dropdown-item" href={link.url}>
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="d-flex gap-2 align-items-center">
              <Button variant="outline-dark" className="rounded-pill btn-sm fw-medium fs-18">
                ติดต่อฝ่ายขาย
              </Button>
              <Button variant="black" className="rounded-pill btn-sm fw-medium fs-18">
                เข้าสู่ระบบ
              </Button>
            </div>
          </NavbarCollapse>
        </Container>
      </Navbar>
    </header>
  )
}
