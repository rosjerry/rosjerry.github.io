import WhatsAppButton from "./WhatsAppButton.jsx";

export default function Contact() {
  return (
    <section className="contact wrap" id="contact">
      <h2>Contact</h2>
      <p>WhatsApp is the fastest way. Email and LinkedIn if you prefer.</p>
      <WhatsAppButton />
      <ul className="contact-list">
        <li>
          <a href="mailto:rostomi1306@gmail.com">rostomi1306@gmail.com</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/rostomi-kutchukhidze/">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="/assets/cv.pdf" download="Rostomi-Kutchukhidze-CV.pdf">
            Download CV
          </a>
        </li>
      </ul>
    </section>
  );
}
