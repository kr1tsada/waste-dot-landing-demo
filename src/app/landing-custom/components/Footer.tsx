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
      title: 'Product',
      links: [
        { name: 'Features', url: '#features' },
        { name: 'Pricing', url: '#' },
        { name: 'API Docs', url: '#' },
        { name: 'Integrations', url: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', url: '#' },
        { name: 'Blog', url: '#' },
        { name: 'Careers', url: '#' },
        { name: 'Contact', url: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', url: '#' },
        { name: 'Terms of Service', url: '#' },
        { name: 'Cookie Policy', url: '#' },
      ],
    },
  ]

  return (
    <footer className="section-custom section-footer pb-2">
      <Container>
        <Row className="g-4 justify-content-between">
          <div className="col-lg-3">
            <span className="fw-bold fs-4 text-white">WasteDot</span>
            <p className="mt-3 fs-sm">
              Smart waste management solutions for a cleaner, more sustainable world.
            </p>
            <div className="d-flex gap-2 mt-4 mb-2">
              {socialLinks.map(({ icon: Icon, title, url }, idx) => (
                <Link href={url} className="btn btn-sm btn-icon rounded-circle btn-dark" title={title} key={idx}>
                  <Icon className="fs-sm" />
                </Link>
              ))}
            </div>
          </div>
          <Col lg={8} xxl={7}>
            <Row className="g-4">
              {footerLinks.map((section, index) => (
                <Col key={index} xs={6} md={4}>
                  <h5 className="text-white mb-4 ps-2">{section.title}</h5>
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
        <Row className="mt-5">
          <Col xs={12} className="text-center">
            <p className="mb-4">
              &copy; {currentYear} WasteDot. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
