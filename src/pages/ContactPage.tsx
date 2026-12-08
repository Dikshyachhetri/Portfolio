import { showToast } from '../components/Toast'
import { EMAIL, GMAIL_COMPOSE_URL, LINKEDIN_URL, WHATSAPP_URL } from '../lib/links'
import './ContactPage.css'

export default function ContactPage() {
  return (
    <main id="main" className="contact-page lined-surface">
      <div className="contact-inner">
        <div className="contact-head">
          <span className="contact-face" aria-hidden="true">
            <i /><i /><b />
          </span>
          <p className="eyebrow contact-eyebrow">Contact</p>
          <h1 className="display contact-title">
            Let&rsquo;s build <em>something.</em>
          </h1>
          <p className="contact-lede">
            I&rsquo;m looking for full-time product design roles and open to select
            freelance projects. Tell me what you&rsquo;re building and I&rsquo;ll reply
            within two working days.
          </p>
        </div>

        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button className="contact-copy" type="button" onClick={showToast}>
            Copy email
          </button>
        </div>

        <dl className="contact-meta">
          <div>
            <dt>Open to</dt>
            <dd>Full-time · Freelance · Remote</dd>
          </div>
          <div>
            <dt>Response time</dt>
            <dd>Within two working days</dd>
          </div>
        </dl>

        <div className="contact-socials">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer">
            Mail <span aria-hidden="true">↗</span>
          </a>
        </div>

        <figure className="contact-phone" aria-hidden="true">
          <span className="contact-phone-studs">
            <i />
            <i />
          </span>
          <span className="contact-phone-body">
            <span className="contact-phone-screen">
              <span className="contact-phone-notch" />
              <span className="contact-phone-bubble contact-phone-bubble--in">hi!</span>
              <span className="contact-phone-bubble contact-phone-bubble--out">
                let&rsquo;s build something
              </span>
              <span className="contact-phone-lines">
                <i />
                <i />
              </span>
            </span>
            <span className="contact-phone-home" />
          </span>
        </figure>
      </div>
    </main>
  )
}
