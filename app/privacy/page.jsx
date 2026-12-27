import Legal, { List } from '@/app/components/inner/Legal'

const PARTS = [
  [
    'overview',
    'Overview',
    <>
      <h2>Our Commitment to Your Privacy</h2>
      <p>
        EaseBuilds (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting your personal
        data. This privacy policy explains how we collect, use, and protect your information when you use our web development
        services or visit our website at <strong>easebuilds.in</strong>. We comply with Indian data protection laws and follow GDPR
        principles for international users.
      </p>
    </>,
  ],
  [
    'information',
    'Information',
    <>
      <h2>1. Information We Collect</h2>
      <h3>Personal Information You Provide</h3>
      <p>We collect information you voluntarily provide when you:</p>
      <List
        items={[
          'Fill out contact forms',
          'Request quotes or consultations',
          'Sign up for services',
          'Subscribe to newsletter',
          'Contact via phone/WhatsApp',
          'Participate in surveys',
        ]}
      />
      <div className="box">
        <p>
          <strong>Data types:</strong> Name, email, phone number, business information, project requirements, payment details, and any
          information you choose to share.
        </p>
      </div>
      <h3>Automatically Collected Information</h3>
      <p>When you visit our website, we automatically collect:</p>
      <List
        items={[
          'IP address & location (approximate)',
          'Browser type and version',
          'Device information',
          'Pages visited & time spent',
          'Referring website',
          'Date and time of visits',
        ]}
      />
      <div className="box">
        <p>
          <strong>Purpose:</strong> This helps us improve website performance, understand user behavior, and provide better services.
        </p>
      </div>
    </>,
  ],
  [
    'usage',
    'Usage',
    <>
      <h2>2. How We Use Your Information</h2>
      <div className="cols">
        <div className="box">
          <h3>Service Delivery</h3>
          <List
            items={[
              'Respond to inquiries',
              'Provide quotes',
              'Deliver web services',
              'Communicate updates',
              'Provide support',
            ]}
          />
        </div>
        <div className="box">
          <h3>Business Operations</h3>
          <List
            items={['Improve services', 'Analyze usage', 'Prevent fraud', 'Legal compliance', 'Marketing (with consent)']}
          />
        </div>
      </div>
    </>,
  ],
  [
    'cookies',
    'Cookies',
    <>
      <h2>3. Cookies &amp; Tracking</h2>
      <p>
        We use cookies to enhance your experience, analyze traffic, and serve relevant content. You can control cookies through your
        browser settings.
      </p>
      <div className="tw" tabIndex={0} role="region" aria-label="Cookies we use">
        <table>
          <thead>
            <tr>
              <th>Cookie</th>
              <th>What it is for</th>
              <th>Needed?</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Essential', 'Required for functionality', 'Required'],
              ['Analytics', 'Understand usage patterns', 'Optional'],
              ['Marketing', 'Advertising & remarketing', 'Optional'],
            ].map(([type, use, need]) => (
              <tr key={type}>
                <td>
                  <strong>{type}</strong>
                </td>
                <td data-l="What it is for">{use}</td>
                <td data-l="Needed?">{need}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>,
  ],
  [
    'sharing',
    'Sharing',
    <>
      <h2>4. Data Sharing &amp; Security</h2>
      <div className="box">
        <h3>We Do NOT Sell Your Data</h3>
        <p>
          We never sell, rent, or trade your personal information. Your data is confidential and used only for providing our services.
        </p>
      </div>
      <h3>Limited Sharing</h3>
      <p>We may share data with trusted partners only when necessary:</p>
      <List items={['Hosting providers', 'Email services', 'Payment processors', 'Legal authorities (if required)']} />
    </>,
  ],
  [
    'rights',
    'Your Rights',
    <>
      <h2>5. Your Privacy Rights</h2>
      {[
        ['Access', 'Request a copy of your data'],
        ['Correction', 'Fix inaccurate information'],
        ['Deletion', 'Request data removal'],
        ['Portability', 'Receive data in readable format'],
        ['Restriction', 'Limit data usage'],
        ['Objection', 'Object to marketing'],
      ].map(([name, line]) => (
        <div className="pt" key={name}>
          <h3>{name}</h3>
          <p>{line}</p>
        </div>
      ))}
    </>,
  ],
]

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy Policy"
      text="We respect your privacy and are committed to protecting your personal data"
      dates="Last updated: January 1, 2025"
      points={[
        ['Data Protection', 'Industry-standard security measures protect your information'],
        ['Secure Storage', 'Encrypted storage compliant with Indian data laws'],
        ['Your Control', 'Full rights to access, modify, or delete your data'],
      ]}
      parts={PARTS}
      ask={['Questions About Your Privacy?', 'Contact us with any concerns']}
    />
  )
}
