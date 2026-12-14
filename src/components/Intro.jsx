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
      <ul className="points">
        <li>Node.js development with broad full-stack range</li>
        <li>Systems that stay reliable as traffic and teams grow</li>
        <li>Architecture work that finds and removes bottlenecks</li>
        <li>Practical AI integration where it actually speeds the product up</li>
      </ul>
      <WhatsAppButton />
    </section>
  );
}
