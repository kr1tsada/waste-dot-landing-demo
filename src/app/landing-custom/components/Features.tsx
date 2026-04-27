import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Col, Container, Row } from 'react-bootstrap'

type FeatureItem = {
  title: string
  description: string
  imagePosition: 'left' | 'right'
}

const features: FeatureItem[] = [
  {
    title: 'ฐานข้อมูลขยะตามมาตรฐาน',
    description: 'สร้างและจัดการชุดข้อมูลขยะในรูปแบบ หมวดหมู่ ประเภท และชนิด อ้างอิงตามมาตรฐานของแต่ละเมือง เพื่อการวิเคราะห์ที่เป็นระบบ',
    imagePosition: 'right',
  },
  {
    title: 'บันทึกน้ำหนักผ่าน IoT',
    description: 'เชื่อมต่อเครื่องชั่งกับแอปพลิเคชันเพื่อบันทึกข้อมูลน้ำหนักขยะแบบเรียลไทม์ หน่วย กิโลกรัม อย่างแม่นยำและตรวจสอบได้',
    imagePosition: 'left',
  },
  {
    title: 'วิเคราะห์และรายงานผล',
    description: 'ประมวลผลข้อมูลขยะเชิงลึก พร้อม Dashboard และรายงานที่ปรับแต่งได้ ช่วยให้ผู้บริหารตัดสินใจบนข้อมูลจริงได้รวดเร็ว',
    imagePosition: 'right',
  },
  {
    title: 'จัดการเส้นทางจัดเก็บ',
    description: 'วางแผนเส้นทางรถจัดเก็บขยะอัตโนมัติด้วย AI ลดระยะทาง ประหยัดเชื้อเพลิง และลดการปล่อยคาร์บอนอย่างเป็นรูปธรรม',
    imagePosition: 'left',
  },
]

const Features = () => (
  <section className="section-custom" id="features">
    <Row>
      <Col xs={12} className="text-center text-black">
        <h2 className="section-heading mt-3 fs-36 fw-bold mb-5">สำรวจฟีเจอร์ใน WasteDot</h2>
      </Col>
    </Row>
    <Container>
      {features.map((item, idx) => {
        const reverse = item.imagePosition === 'left'
        const Arrow = reverse ? ChevronLeft : ChevronRight
        return (
          <Row key={idx} className={`align-items-center g-4 mb-5 ${reverse ? 'flex-row-reverse' : ''}`}>
            <Col md={6}>
              <h3 className="feature-block-title">
                {reverse && <Arrow size={24} strokeWidth={2} />}
                <span>{item.title}</span>
                {!reverse && <Arrow size={24} strokeWidth={2} />}
              </h3>
              <p className="feature-block-desc mt-3 mb-0">{item.description}</p>
            </Col>
            <Col md={6} className="d-flex justify-content-center">
              <div className="feature-image-placeholder" />
            </Col>
          </Row>
        )
      })}
    </Container>
  </section>
)

export default Features
