import WhatsAppButton from "./WhatsAppButton.jsx";

export default function Intro() {
  return (
    <section className="intro wrap">
      <p className="eyebrow">Tbilisi · Node.js</p>
      <h1>Rostomi Kutchukhidze</h1>
      <p className="lede">
        Full-stack JavaScript engineer, specialized in Node.js. I help
        businesses build scalable, efficient, well-architected software.
      </p>
      <WhatsAppButton />
    </section>
  );
}
