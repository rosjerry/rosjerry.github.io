import { WHATSAPP_HREF } from "../config.js";
import WhatsAppIcon from "./WhatsAppIcon.jsx";

export default function WhatsAppButton() {
  return (
    <a className="btn-whatsapp" href={WHATSAPP_HREF}>
      <WhatsAppIcon />
      Message on WhatsApp
    </a>
  );
}
