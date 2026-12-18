import { useRef } from "react";
import { Orbit } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type Entry = "terms" | "contact" | "about" | null;

export function KundliEntry({
  entry,
  onChange,
}: {
  entry: Entry;
  onChange: (entry: Entry) => void;
}) {
  const returnFocus = useRef<HTMLElement | null>(null);

  const titles: Record<Exclude<Entry, null>, string> = {
    terms: "A thoughtful approach to Vedic wisdom",
    contact: "Get in touch",
    about: "Ancient Vedic wisdom. A new perspective.",
  };

  return (
    <Dialog
      open={entry !== null}
      onOpenChange={(open) => {
        if (!open) onChange(null);
      }}
    >
      <DialogContent
        onOpenAutoFocus={() => {
          const active = document.activeElement;
          returnFocus.current = active instanceof HTMLElement ? active : null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus.current?.focus();
        }}
      >
        <div className="tool-icon mb-2">
          <Orbit />
        </div>
        <DialogHeader>
          <DialogTitle className="pr-4 font-display text-2xl leading-snug">
            {entry ? titles[entry] : "Kundli AI"}
          </DialogTitle>
          <DialogDescription>Explore at your own pace, with clarity and care.</DialogDescription>
        </DialogHeader>

        {entry === "terms" && (
          <div className="modal-note space-y-3">
            <p>
              Kundli AI offers traditional Vedic Jyotish perspectives for reflection and personal
              insight. Astrology is a traditional framework, not a scientifically established method
              of predicting personal outcomes.
            </p>
            <p>
              Do not rely on astrological interpretations for medical, legal, financial, or other
              high-stakes decisions. Seek qualified professional advice where appropriate.
            </p>
          </div>
        )}
        {entry === "contact" && (
          <p className="modal-note">
            Our verified support contact will be added before public launch. No contact form is
            collecting messages right now.
          </p>
        )}
        {entry === "about" && (
          <p className="modal-note">
            Kundli AI brings authentic Vedic Jyotish traditions into a calm, accessible experience.
            Our aim is self-understanding, not fear-based prediction: clear explanations of Rashi,
            Lagna, Nakshatra, Dasha, and Upaya with room for your own perspective.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
