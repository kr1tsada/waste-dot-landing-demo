import ctaImg from '@/assets/images/stock/small-8.jpg'
import { ChevronRight } from 'lucide-react'
import { Button, Col, Row } from 'react-bootstrap'

const CTA = () => {
  return (
    <section id="cta">
      <div className="section-cta section-cta-xl position-relative card-side-img overflow-hidden" style={{ backgroundImage: `url(${ctaImg.src})` }}>
        <div className="card-img-overlay d-flex align-items-center flex-column gap-3 justify-content-center auth-overlay text-center">
          <h3 className="text-white fs-60 mb-0 fw-bold cta-heading">
            แพลตฟอร์มวัดผล รายงานตรวจสอบ <br /> เพื่อประเมิณความถูกต้องและประสิทธิภาพ
            <br />
            ในการจัดการขยะ
          </h3>
          <Row>
            <Col className="d-flex align-items-center gap-3">
              <Button variant="black" className="rounded-pill btn-sm fw-medium fs-18">
                เริ่มต้นใช้งาน
              </Button>
              <a href="#" className="cta-link text-white fs-18 d-inline-flex align-items-center gap-1">
                เรียนรู้ Wastedot Accounting โปรแกรมบัญชีขยะออนไลน์ <ChevronRight size={18} />
              </a>
            </Col>
          </Row>
        </div>
      </div>
    </section>
  )
}

export default CTA
