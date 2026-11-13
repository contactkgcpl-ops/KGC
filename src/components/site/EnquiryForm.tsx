import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, services } from "@/data/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
  interest: z.string().min(1),
  message: z.string().trim().min(10, "Please describe your requirement").max(2000),
});
type Data = z.infer<typeof schema>;

const field =
  "w-full border border-input bg-card px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

export function buildMessage(d: Data) {
  return `Hello Keval,\n\nName: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\nPhone: ${d.phone}\nArea of interest: ${d.interest}\n\n${d.message}`;
}

export function EnquiryForm({ defaultInterest }: { defaultInterest?: string }) {
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [data, setData] = useState<Data | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setData(r.data);
  }

  if (data) {
    const msg = buildMessage(data);
    const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Consultation enquiry — ${data.company}`)}&body=${encodeURIComponent(msg)}`;
    const wa = `${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-card p-8 shadow-card md:p-10">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl font-bold text-navy">Your enquiry is ready to send.</h3>
        <p className="text-muted-foreground">Choose how you'd like to send it — your details are already filled in.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg"><a href={wa} target="_blank" rel="noreferrer"><MessageCircle /> Send on WhatsApp</a></Button>
          <Button asChild size="lg" variant="outline"><a href={mail}><Mail /> Send by email</a></Button>
        </div>
        <button className="text-sm text-muted-foreground underline" onClick={() => setData(null)}>Edit enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 border border-border bg-card p-6 shadow-card md:grid-cols-2 md:p-10">
      <F label="Full Name" name="name" err={errors.name}><input id="name" name="name" className={field} autoComplete="name" /></F>
      <F label="Company Name" name="company" err={errors.company}><input id="company" name="company" className={field} autoComplete="organization" /></F>
      <F label="Email" name="email" err={errors.email}><input id="email" name="email" type="email" className={field} autoComplete="email" /></F>
      <F label="Phone / WhatsApp" name="phone" err={errors.phone}><input id="phone" name="phone" type="tel" className={field} autoComplete="tel" /></F>
      <div className="md:col-span-2">
        <F label="Area of Interest" name="interest">
          <select id="interest" name="interest" defaultValue={defaultInterest ?? "General discussion"} className={field}>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
            <option>Spice Sigma factory audit</option>
            <option>General discussion</option>
          </select>
        </F>
      </div>
      <div className="md:col-span-2">
        <F label="Your Requirement" name="message" err={errors.message}>
          <textarea id="message" name="message" rows={5} className={field} placeholder="Briefly describe your plant, product or project…" />
        </F>
      </div>
      <div className="flex flex-col items-start justify-between gap-4 md:col-span-2 md:flex-row md:items-center">
        <p className="text-xs text-muted-foreground">Sent directly to Keval Gandhi by WhatsApp or email.</p>
        <Button type="submit" size="lg">Continue</Button>
      </div>
    </form>
  );
}

function F({ label, name, err, children }: { label: string; name: string; err?: string | undefined; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2" htmlFor={name}>
      <span className="tech text-xs font-medium uppercase tracking-[0.12em] text-steel">{label}</span>
      {children}
      {err && <span className="text-sm text-destructive">{err}</span>}
    </label>
  );
}
