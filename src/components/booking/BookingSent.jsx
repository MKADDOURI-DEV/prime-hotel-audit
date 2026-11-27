import { CalendarCheck } from "lucide-react";
import { bookingMessage, whatsappBookingHref } from "@/lib/booking";
import { config } from "@/content/config";

export default function BookingSent({ c, lang, values, onAgain }) {
  const page = c.booking;

  return (
    <div className="rounded-[22px] border border-primary/30 bg-card p-5 md:p-8">
      <CalendarCheck className="h-6 w-6 text-primary" />
      <h2 className="mt-3 display-3 text-foreground">{page.sent.title}</h2>
      <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-muted-foreground">{page.sent.text}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {config.contact.whatsapp ? (
          <a href={whatsappBookingHref(bookingMessage(lang, page.whatsapp, values))} target="_blank" rel="noopener noreferrer" className="btn-gold">
            {c.contact.info.whatsappCta}
          </a>
        ) : null}
        <button type="button" onClick={onAgain} className="btn-ghost">
          {page.sent.again}
        </button>
      </div>
    </div>
  );
}