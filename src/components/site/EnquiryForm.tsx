import { useState, type FormEvent } from "react";
import { PRODUCTS } from "@/data/products";
import { EMAIL, PHONE } from "@/lib/site";

// Same EmailJS account and templates as before the redesign.
const SERVICE_ID = "service_uhl9fdm";
const USER_TEMPLATE_ID = "template_81rxop9";
const COMPANY_TEMPLATE_ID = "template_65xkusg";
const PUBLIC_KEY = "6XBnvcwhglewFavG5";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || "").trim();
    const user_name = value("user_name");
    const user_email = value("user_email");
    const shared = {
      reply_to: user_email, from_email: user_email, user_name, user_email, user_phone: value("user_phone"),
      user_message: value("user_message"), message: value("user_message"),
      product_name: value("product_name"), product: value("product_name"),
    };
    const to = (email: string) => ({ to_email: email, to: email, recipient_email: email, user_mail: email });
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      // The enquiry itself must arrive. The customer's copy is a courtesy.
      await emailjs.send(SERVICE_ID, COMPANY_TEMPLATE_ID, { ...shared, ...to(EMAIL), company_email: EMAIL, to_name: "GoodWill Plast", company_name: "GoodWill Plast" }, PUBLIC_KEY);
      emailjs.send(SERVICE_ID, USER_TEMPLATE_ID, { ...shared, ...to(user_email), to_name: user_name, name: user_name }, PUBLIC_KEY).catch((err) => console.error("Confirmation email failed:", err));
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Enquiry failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="message" style={{ background: "#E9EFF6" }}>
      <div className="wrap pad two">
        <div>
          <h2 className="h2 rv">Send us a message</h2>
          <p className="muted" style={{ marginTop: 20, maxWidth: "42ch", fontSize: 19 }}>Tell us what you pack, the container, the colour and how many you need.</p>
        </div>
        <form onSubmit={submit} className="col" style={{ gap: 20 }}>
          <label className="lab">Name<input className="inp" name="user_name" autoComplete="name" required /></label>
          <label className="lab">Email<input className="inp" name="user_email" type="email" autoComplete="email" required /></label>
          <label className="lab">Phone (optional)<input className="inp" name="user_phone" type="tel" autoComplete="tel" /></label>
          <label className="lab">Container (optional)
            <select className="inp" name="product_name" defaultValue="">
              <option value="">Not sure yet</option>
              {PRODUCTS.map((p) => <option key={p.id} value={`${p.name} (${p.size})`}>{`${p.name}, ${p.size}`}</option>)}
            </select>
          </label>
          <label className="lab">Message<textarea className="inp" name="user_message" rows={5} required /></label>
          <button className="bt blue" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
          <div role="status" style={{ fontWeight: 600 }}>
            {status === "sent" && "Message sent. We'll reply by email or phone."}
            {status === "error" && <span style={{ color: "#B3181E" }}>Your message didn't send. Please call <a href={PHONE.tel}>{PHONE.text}</a> or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
