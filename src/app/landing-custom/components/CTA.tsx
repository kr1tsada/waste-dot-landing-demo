import ctaImg from '@/assets/images/landing-cta.jpg'
import { Button } from 'react-bootstrap'

const CTA = () => {
  return (
    <section id="cta">
      <div className="section-cta position-relative card-side-img overflow-hidden" style={{ backgroundImage: `url(${ctaImg.src})` }}>
        <div className="card-img-overlay d-flex align-items-center flex-column gap-3 justify-content-center auth-overlay text-center">
          <h3 className="text-white fs-24 mb-0 fw-bold">
            Ready to Get Started?
          </h3>
          <p className="text-white text-opacity-75 fs-md">
            Join us today and take the first step towards a cleaner future.
          </p>
          <Button variant="light" className="rounded-pill">
            Sign Up Free
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CTA
