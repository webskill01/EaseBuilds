import Legal, { List } from '@/app/components/inner/Legal'

const PARTS = [
  [
    'overview',
    'Overview',
    <>
      <h2>Agreement to Terms</h2>
      <p>
        These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;Client,&quot;
        &quot;you,&quot; or &quot;your&quot;) and EaseBuilds (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) regarding your use of
        our web development services available at <strong>easebuilds.in</strong>.
      </p>
      <p>
        By engaging our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not
        agree with these Terms, please do not use our services.
      </p>
    </>,
  ],
  [
    'services',
    'Services',
    <>
      <h2>1. Services Provided</h2>
      <h3>1.1 Service Offerings</h3>
      <p>EaseBuilds provides the following web development services:</p>
      <List
        items={[
          'Custom website design and development',
          'E-commerce website development',
          'Search Engine Optimization (SEO)',
          'Website maintenance and support',
          'Website hosting setup assistance',
          'Domain registration guidance',
        ]}
      />
      <h3>1.2 Service Scope</h3>
      <p>
        The specific scope of work will be detailed in a separate project proposal or service agreement. We will deliver services
        according to mutually agreed specifications, timelines, and deliverables.
      </p>
      <div className="box">
        <p>
          <strong>Note:</strong> Any services not explicitly mentioned in your service agreement are not covered and may require
          additional fees.
        </p>
      </div>
    </>,
  ],
  [
    'payment',
    'Payment',
    <>
      <h2>2. Payment Terms</h2>
      <h3>2.1 Pricing &amp; Payment Schedule</h3>
      <List
        items={[
          'All prices are quoted in Indian Rupees (₹) unless otherwise specified',
          'Payment schedule: 50% advance, 50% upon project completion',
          'For monthly services: Payment due at the beginning of each billing cycle',
          'Prices are subject to change with 30 days notice for ongoing services',
        ]}
      />
      <h3>2.2 Payment Methods</h3>
      <p>We accept the following payment methods:</p>
      <List items={['Bank Transfer', 'UPI/PhonePe', 'Online Payment']} />
      <h3>2.3 Late Payments</h3>
      <p>
        Invoices not paid within 7 days of the due date may incur a late fee of 2% per month. We reserve the right to suspend services
        until payment is received. Projects will not be delivered until full payment is made.
      </p>
    </>,
  ],
  [
    'refunds',
    'Refunds',
    <>
      <h2>3. Refund &amp; Cancellation Policy</h2>
      <h3>3.1 Refund Eligibility</h3>
      <p>Refunds may be provided in the following circumstances:</p>
      <List
        items={[
          'Project cancellation before work begins: 100% refund minus processing fees',
          'Service failure due to our fault: Partial or full refund based on work completed',
          'Dissatisfaction after initial review: Revisions provided, refund not guaranteed',
        ]}
      />
      <h3>3.2 No Refund Scenarios</h3>
      <p>Refunds will NOT be provided for:</p>
      <List
        items={[
          'Change of mind after work has started',
          'Completed projects that meet agreed specifications',
          'Third-party services (hosting, domains, plugins)',
          'Delayed projects due to client non-responsiveness',
        ]}
      />
    </>,
  ],
  [
    'intellectual-property',
    'IP Rights',
    <>
      <h2>4. Intellectual Property Rights</h2>
      <h3>4.1 Client Ownership</h3>
      <p>
        Upon full payment, you will own all rights to the final deliverables including custom designs, code, and content created
        specifically for your project. This includes source files, graphics, and website code.
      </p>
      <h3>4.2 Third-Party Components</h3>
      <p>Your website may include third-party components such as:</p>
      <List
        items={[
          'Open-source frameworks and libraries (React, Next.js, etc.)',
          'Stock photos and icons (if used)',
          'Third-party plugins and integrations',
        ]}
      />
      <p>These components retain their original licenses and are not owned by you or us.</p>
      <h3>4.3 Portfolio Rights</h3>
      <p>
        We reserve the right to display your completed website in our portfolio, case studies, and marketing materials unless you
        explicitly request otherwise. We will credit your business appropriately.
      </p>
    </>,
  ],
  [
    'warranties',
    'Warranties',
    <>
      <h2>5. Warranties &amp; Support</h2>
      <h3>5.1 Warranty Period</h3>
      <p>
        We provide a <strong>30-day warranty</strong> period from project delivery for:
      </p>
      <List
        items={[
          'Bug fixes and technical issues',
          'Browser compatibility problems',
          'Mobile responsiveness issues',
          'Performance optimization',
        ]}
      />
      <h3>5.2 What&apos;s NOT Covered</h3>
      <List
        items={[
          'Content changes or additions',
          'New features or functionality',
          'Third-party service failures (hosting, domains)',
          'Issues caused by client modifications',
          'Hacking or security breaches (unless due to our code)',
        ]}
      />
    </>,
  ],
  [
    'liability',
    'Liability',
    <>
      <h2>6. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, EaseBuilds shall not be liable for any indirect, incidental, special, consequential, or
        punitive damages, including but not limited to loss of profits, data, or business opportunities arising from:
      </p>
      <List
        items={[
          'Website downtime or technical failures',
          'Loss of business or revenue',
          'Data loss or corruption',
          'Third-party service failures',
          'SEO ranking changes',
          'Security breaches not caused by our negligence',
        ]}
      />
      <div className="box">
        <p>
          <strong>Maximum Liability:</strong> Our total liability shall not exceed the amount paid by you for the specific service giving
          rise to the claim.
        </p>
      </div>
    </>,
  ],
]

export default function TermsPage() {
  return (
    <Legal
      title="Terms of Service"
      text="Please read these terms carefully before using our web development services"
      dates="Effective: January 1, 2024 · Updated: January 1, 2025"
      points={[
        ['Fair Agreement', 'Transparent terms protecting both parties'],
        ['Legal Protection', 'Compliant with Indian business laws'],
        ['Your Rights', 'Clear rights and responsibilities'],
      ]}
      parts={PARTS}
      ask={[
        'Questions About These Terms?',
        'Contact us for clarification or concerns',
        'These Terms of Service are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Patiala, Punjab, India.',
      ]}
    />
  )
}
