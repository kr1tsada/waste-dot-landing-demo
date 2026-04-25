import ctaImg from '@/assets/images/stock/small-8.jpg'
import { Button } from 'react-bootstrap'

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
          <Button variant="dark" className="rounded-pill btn-sm fw-medium fs-18">
            เริ่มต้นใช้งาน
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CTA
