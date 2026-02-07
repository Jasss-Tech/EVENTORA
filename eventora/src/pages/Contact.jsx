import PageTransition from "../components/PageTransition";
import "../Pages_Stylesheet/Contact.css";

const Contact = () => {
  return (
    <PageTransition>
      <div className="contact-page">
        <div className="contact-hero">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you</p>
        </div>

        <div className="contact-card">
          <p>If you have questions or need support, feel free to reach out.</p>

          <div className="contact-info">
            <p><strong>📧 Email:</strong> ieee.mtts@example.com</p>
            <p><strong>📞 Phone:</strong> +91 98765 43210</p>
            <p><strong>📍 Address:</strong> IEEE MTTS Chapter</p>
          </div>

          <div className="contact-creators">
            <h4>Creators</h4>
            <p>JASON WESELY ABRAHAM</p>
            <p>JENSON ANTONY</p>
            <p>KEVIN</p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
