export default function PrivacyPolicy() {
  return (
    <div className="bg-[#04152c] text-gray-100 min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto bg-surface-bright rounded-lg shadow-xl p-8 md:p-12">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Privacy Policy
        </h1>
        <p className="text-center text-gray-400 mb-2">
          For ServEaso App
        </p>
        <p className="text-center text-sm text-gray-500 mb-8">
          Effective Date: June 22, 2025
        </p>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-gray-300 leading-relaxed">
            At ServEaso, we respect your privacy and are committed to protecting your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when 
            you use our mobile application and services.
          </p>
        </div>

        <hr className="border-outline-variant/30 my-8" />

        {/* Who We Are */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Who We Are</h2>
          <p className="text-gray-300 leading-relaxed">
            ServEaso is a home services booking platform operated by ServEase Innovations. We connect 
            customers with trusted service professionals including cooks, maids, nannies, and caregivers 
            across India.
          </p>
        </section>

        {/* Information We Collect */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Information We Collect</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            We collect information to provide better services to our users. The information we collect includes:
          </p>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">Information You Provide</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
            <li><strong>Contact Information:</strong> Name, email address, phone number</li>
            <li><strong>Service Preferences:</strong> Type of services you book, scheduling preferences</li>
            <li><strong>Household Information:</strong> Number of family members, specific requirements</li>
            <li><strong>Payment Information:</strong> Payment card details (processed securely via Razorpay)</li>
            <li><strong>Identification for Providers:</strong> Government ID, background verification documents</li>
            <li><strong>Communication Content:</strong> Messages between customers and service providers</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">Automatically Collected Information</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li><strong>Usage Data:</strong> How you interact with the app, features used, time spent</li>
            <li><strong>Technical Data:</strong> Device type, operating system, IP address, app version</li>
            <li><strong>Cookies and Tracking:</strong> To improve user experience and app performance</li>
          </ul>
        </section>

        <hr className="border-outline-variant/30 my-8" />

        {/* Location Information - Required by Google Play */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Location Information</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            ServEaso collects and uses your device's location information when you use our app to help you 
            find nearby service providers and set your service address.
          </p>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">Why We Use Location Data</h3>
          <div className="text-gray-300 leading-relaxed mb-6">
            <p>We use your location to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Find nearby service providers</li>
              <li>Display available services based on your location</li>
              <li>Help you set your service delivery address</li>
              <li>Match you with local service professionals</li>
              <li>Calculate distances and estimated arrival times</li>
            </ul>
          </div>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">When We Access Location</h3>
          <p className="text-gray-300 leading-relaxed mb-6">
            We access location <strong>only when the app is open and in use</strong> (foreground access). 
            We do <strong>NOT</strong> access your location in the background or when the app is closed.
          </p>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">Location Data Sharing</h3>
          <p className="text-gray-300 leading-relaxed mb-6">
            Your precise GPS coordinates are <strong>NOT</strong> shared with service providers. We share 
            only your service address (street address) with the provider you book. Location data is{" "}
            <strong>NOT</strong> sold to third parties.
          </p>

          <h3 className="text-xl font-semibold mb-3 text-on-surface">Your Control Over Location Data</h3>
          <p className="text-gray-300 leading-relaxed">
            You can enable or disable location access anytime in your device Settings → Apps → ServEaso → 
            Permissions. You can also use the app without location by manually entering your address.
          </p>
        </section>

        <hr className="border-outline-variant/30 my-8" />

        {/* How We Use Information */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Provide, maintain, and improve our services</li>
            <li>Process bookings and facilitate service delivery</li>
            <li>Process payments securely through our payment partners</li>
            <li>Send booking confirmations, updates, and notifications</li>
            <li>Provide customer support</li>
            <li>Detect and prevent fraud or security issues</li>
            <li>Analyze usage patterns to improve user experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        {/* Information Sharing */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">How We Share Your Information</h2>
          <div className="text-gray-300 leading-relaxed space-y-4">
            <p>
              <strong>With Service Providers:</strong> We share your name, service address, and booking 
              details with the professional you book.
            </p>
            <p>
              <strong>With Payment Processors:</strong> Payment information is shared with Razorpay to 
              process transactions securely.
            </p>
            <p>
              <strong>For Legal Compliance:</strong> We may disclose information if required by law or 
              to protect our rights and users' safety.
            </p>
            <p>
              <strong>We Do NOT:</strong> Sell your personal information to third parties or use it for 
              purposes unrelated to our services.
            </p>
          </div>
        </section>

        {/* Data Security */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Data Security</h2>
          <p className="text-gray-300 leading-relaxed">
            We implement industry-standard security measures to protect your information from unauthorized 
            access, disclosure, alteration, or destruction. Payment information is processed through 
            PCI-DSS compliant payment gateways. However, no method of transmission over the internet is 
            100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        {/* Your Rights */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Your Rights</h2>
          <p className="text-gray-300 leading-relaxed mb-4">You have the right to:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Access and review your personal information</li>
            <li>Update or correct inaccurate information</li>
            <li>Request deletion of your account and data</li>
            <li>Opt-out of promotional communications</li>
            <li>Withdraw consent for data processing (where applicable)</li>
          </ul>
        </section>

        {/* Children's Privacy */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Children's Privacy</h2>
          <p className="text-gray-300 leading-relaxed">
            Our services are intended for users aged 18 and above. We do not knowingly collect information 
            from children under 18. If we become aware of such collection, we will take steps to delete 
            the information.
          </p>
        </section>

        {/* Changes to Policy */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Changes to This Policy</h2>
          <p className="text-gray-300 leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify you of significant changes 
            through the app or via email. Continued use of ServEaso after changes constitutes acceptance 
            of the updated policy.
          </p>
        </section>

        <hr className="border-outline-variant/30 my-8" />

        {/* Contact Us */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-primary">Contact Us</h2>
          <div className="bg-[#1a2942] p-6 rounded-lg">
            <p className="text-gray-300 leading-relaxed mb-4">
              If you have questions about this Privacy Policy or how we handle your information, please 
              contact us:
            </p>
            <div className="text-gray-300">
              <p className="font-semibold">ServEase Innovations</p>
              <p>Bangalore, Karnataka, India</p>
              <p>Email: <a href="mailto:support@serveaso.com" className="text-primary hover:underline">support@serveaso.com</a></p>
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <div className="bg-yellow-900/20 border border-yellow-700/50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4 text-yellow-400">Important Considerations</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
            <li>
              This privacy policy applies to the ServEaso mobile application and related services
            </li>
            <li>
              By using ServEaso, you consent to the collection and use of information as described in 
              this policy
            </li>
            <li>
              Service providers are independent contractors and are responsible for their own privacy 
              practices
            </li>
            <li>
              We use third-party services (like Razorpay for payments) that have their own privacy policies
            </li>
            <li>
              You can request a copy of your data or account deletion by contacting us
            </li>
            <li>
              Some features may not work properly if you disable location or other permissions
            </li>
          </ul>
          <p className="text-sm text-gray-400 mt-4 italic">
            Note: This privacy policy is provided for transparency and complies with applicable data 
            protection regulations including Indian data protection laws and Google Play/Apple App Store 
            requirements.
          </p>
        </div>
      </div>
    </div>
  );
}
