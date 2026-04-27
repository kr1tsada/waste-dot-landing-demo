import { Col, Container, Row } from 'react-bootstrap'
import { currentYear } from '@/helpers'
import Link from 'next/link'
import { LuFacebook, LuInstagram } from 'react-icons/lu'
import { TbBrandX } from 'react-icons/tb'
import type { footerLinksType, socialLinksType } from '../types'

const Footer = () => {
  const socialLinks: socialLinksType[] = [
    { title: 'Facebook', icon: LuFacebook, url: '#' },
    { title: 'X', icon: TbBrandX, url: '#' },
    { title: 'Instagram', icon: LuInstagram, url: '#' },
  ]

  const footerLinks: footerLinksType[] = [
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
      title: 'เกี่ยวกับ',
      links: [
        { name: 'เวสต์ดอท', url: '#' },
        { name: 'วิจัยและพัฒนา', url: '#' },
        { name: 'ความร่วมมือ', url: '#' },
      ],
    },
    {
      title: 'ข้อกำหนดและเงื่อนไขการใช้งานทั่วไป',
      links: [
        { name: 'ข้อกำหนดและเงื่อนไข', url: '#' },
        { name: 'นโยบายความเป็นส่วนตัว', url: '#' },
        { name: 'วิธีใช้งาน', url: '#' },
      ],
    },
  ]

  return (
    <footer className="section-custom section-footer pb-2">
      <Container className="footer-container">
        <Row className="g-4 justify-content-between">
          <div className="col-lg-3">
            <img src="/images/waste-dot-logo.webp" alt="WasteDot" height={28} />
          </div>
          <Col lg={9}>
            <Row className="g-4">
              {footerLinks.map((section, index) => (
                <Col key={index} xs={6} md={3}>
                  <h5 className="mb-4 ps-2">{section.title}</h5>
                  <ul className="nav flex-column">
                    {section.links.map((link, i) => (
                      <li className="nav-item" key={i}>
                        <Link href={link.url} className={`nav-link ${i === 0 && 'pt-0'}`}>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
      <Container>
        <Row className="mt-2">
          <Col xs={12} className="text-left">
            <p className="mb-4">WasteDot &copy; {currentYear}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
