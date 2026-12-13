import { Button } from '@/components/ui/Button'
import { LegalPage } from '@/components/LegalPage'

/** Clears the saved cookie choice and reloads, so the consent banner shows again */
function changeCookiePreferences() {
  try {
    localStorage.removeItem('cookie_consent')
  } catch {
    // Storage unavailable; nothing saved to clear
  }
  window.location.reload()
}

export function Cookies() {
  return (
    <LegalPage title="Cookie policy" subtitle="How and why we use cookies on this website." updated="January 2026">
      <div>
        <h2>1. Introduction</h2>
        <p>
          Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently, to improve the user experience, and to provide information to site owners. This policy explains what cookies we use on the ProfitWise Accountants website and how you can manage your preferences.
        </p>
      </div>

      <div>
        <h2>2. Types of cookies we use</h2>
        <p>
          We use the following types of cookies:
        </p>
        <ul>
          <li><strong>Essential cookies</strong> – Necessary for the website to function (e.g. security, load balancing). These cannot be disabled.</li>
          <li><strong>Analytics cookies</strong> – Help us understand how visitors use our site (e.g. pages viewed, time on site) so we can improve it.</li>
          <li><strong>Functional cookies</strong> – Remember your preferences (e.g. language, region) to give you a more personalised experience.</li>
          <li><strong>Marketing cookies</strong> – We do not currently use marketing or advertising cookies on our website.</li>
        </ul>
      </div>

      <div>
        <h2>3. How we use cookies</h2>
        <p>
          We use cookies to run our website, improve your experience, and understand how the site is used. We do not sell your data. Cookie data is used only in line with this policy and our Privacy Policy.
        </p>
      </div>

      <div>
        <h2>4. How to manage cookies</h2>
        <p>
          You can manage or disable cookies in your browser settings. Most browsers allow you to block or delete cookies. If you block all cookies, some parts of our website may not work as intended. You can also change your cookie preferences for this site at any time using the button below; this will show the cookie consent banner again so you can make a new choice.
        </p>
        <Button
          variant="outline"
          size="md"
          onClick={changeCookiePreferences}
        >
          Change cookie preferences
        </Button>
      </div>

      <div>
        <h2>5. Third-party cookies</h2>
        <p>
          Some content on our site is provided by third parties (for example, Google Maps for location and Elfsight and Trustpilot for reviews). These services may set their own cookies. We do not control these cookies; their use is governed by the respective third party&apos;s privacy and cookie policy.
        </p>
      </div>

      <div>
        <h2>6. Updates</h2>
        <p>
          We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons. The &quot;Last updated&quot; date at the top of this page will be revised when we make changes. We encourage you to check this page periodically.
        </p>
      </div>

      <div>
        <h2>7. Contact</h2>
        <p>
          For any questions about our use of cookies or this policy, please contact us at{' '}
          <a href="mailto:info@profitwiseaccountants.com">
            info@profitwiseaccountants.com
          </a>
          {' '}or at Unit 6A, Firtree House, 4 Creek Road, Barking, IG11 0JH.
        </p>
      </div>
    </LegalPage>
  )
}
