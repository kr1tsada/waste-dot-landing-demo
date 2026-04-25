import { Col, Container, Row } from 'react-bootstrap'

const features = [
  {
    icon: '♻️',
    title: 'Smart Waste Tracking',
    description: 'Track waste collection, recycling rates, and disposal metrics in real-time with intuitive dashboards.',
  },
  {
    icon: '📊',
    title: 'Analytics & Reports',
    description: 'Generate detailed reports on waste patterns, cost savings, and environmental impact effortlessly.',
  },
  {
    icon: '🔔',
    title: 'Smart Notifications',
    description: 'Get alerts for collection schedules, overflow warnings, and compliance deadlines automatically.',
  },
  {
    icon: '🗺️',
    title: 'Route Optimization',
    description: 'AI-powered route planning for collection vehicles to reduce fuel costs and carbon emissions.',
  },
  {
    icon: '📱',
    title: 'Mobile Ready',
    description: 'Access your dashboard anywhere. Manage operations from the field with our responsive mobile interface.',
  },
  {
    icon: '🔒',
    title: 'Secure & Compliant',
    description: 'Enterprise-grade security with full compliance to environmental regulations and data protection standards.',
  },
]

const Features = () => {
  return (
    <section className="section-custom bg-light bg-opacity-30 border-top border-light border-bottom" id="features">
      <Container>
        <Row>
          <Col xs={12} className="text-center">
            <span className="text-muted rounded-3 d-inline-block">♻️ Built for a Sustainable Future</span>
            <h2 className="mt-3 fw-bold mb-5">
              Discover the Core <span className="text-primary">Features</span>
            </h2>
          </Col>
        </Row>
        <Row className="g-4 pb-5">
          {features.map((feature, idx) => (
            <Col key={idx} md={6} lg={4}>
              <div className="p-4 bg-white rounded-3 h-100 shadow-sm">
                <div className="fs-2 mb-3">{feature.icon}</div>
                <h5 className="mb-2">{feature.title}</h5>
                <p className="text-muted fs-sm mb-0">{feature.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Features
