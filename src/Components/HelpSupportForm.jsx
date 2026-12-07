function HelpSupportForm() {
  return (
    <main className="help-content">
      <div className="help-box">
        <h2>Help &amp; Support</h2>

        <h3 className="faq-title">
           <span className="faq-question-icon">?</span>
           <span>Frequently Asked Questions</span>
        </h3>

        <div className="faq-list">
          <div className="faq-item">
            <h4>How do I update my profile?</h4>
            <p>
              Click on "Profile Settings" in the sidebar to edit your
              personal information, address, and other details.
            </p>
          </div>

          <div className="faq-item">
            <h4>Is my data secure?</h4>
            <p>
              This is a demo application for learning purposes. In a
              production app, data would be encrypted and stored securely
              on servers.
            </p>
          </div>

          <div className="faq-item">
            <h4>How do I change my password?</h4>
            <p>
              Go to "Security" in the sidebar, enter your current
              password, then set and confirm your new password.
            </p>
          </div>
        </div>

        <section className="contact-section">
          <h3 className="contact-title">
            <svg
              className="help-icon phone-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M5 3h4l2 5-2.5 1.8a15 15 0 0 0 5.7 5.7L16 13l5 2v4c0 1.1-.9 2-2 2C9.6 21 3 14.4 3 5c0-1.1.9-2 2-2Z" />
            </svg>
            Contact Support
          </h3>

          <p>
            This is a demonstration application for learning web
            development. In a real application, you would find contact
            information and support options here.
          </p>
        </section>
      </div>
    </main>
  );
}

export default HelpSupportForm;