import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/services";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  email: z.string().trim().email("Please enter a valid work email").max(255),
  phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
  interest: z.enum(["Industrial Consulting", "Engineering Solutions", "Both"]),
  industry: z.string().min(1, "Please select an industry"),
  message: z.string().trim().min(10, "Please describe your requirement").max(2000),
});

const field =
  "w-full border border-input bg-card px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

export function EnquiryForm({ defaultInterest }: { defaultInterest?: "Industrial Consulting" | "Engineering Solutions" }) {
  const [errors, setErrors] = useState<Partial<Record<keyof z.infer<typeof schema>, string>>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  }

  if (sent)
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-card p-10 shadow-card">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl font-bold text-navy">Thank you — enquiry received.</h3>
        <p className="text-muted-foreground">
          This is a prototype form. In the live site, our team would respond within two working days.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 border border-border bg-card p-6 shadow-card md:grid-cols-2 md:p-10">
      <F label="Full Name" name="name" err={errors.name}><input name="name" className={field} autoComplete="name" /></F>
      <F label="Company Name" name="company" err={errors.company}><input name="company" className={field} autoComplete="organization" /></F>
      <F label="Work Email" name="email" err={errors.email}><input name="email" type="email" className={field} autoComplete="email" /></F>
      <F label="Phone Number" name="phone" err={errors.phone}><input name="phone" type="tel" className={field} autoComplete="tel" /></F>
      <F label="Interested In" name="interest" err={errors.interest}>
        <select name="interest" defaultValue={defaultInterest ?? "Both"} className={field}>
          <option>Industrial Consulting</option>
          <option>Engineering Solutions</option>
          <option>Both</option>
        </select>
      </F>
      <F label="Industry" name="industry" err={errors.industry}>
        <select name="industry" defaultValue="" className={field}>
          <option value="" disabled>Select industry</option>
          {industries.map((i) => <option key={i.name}>{i.name}</option>)}
          <option>Other</option>
        </select>
      </F>
      <div className="md:col-span-2">
        <F label="Project or Business Requirement" name="message" err={errors.message}>
          <textarea name="message" rows={5} className={field} placeholder="Briefly describe your challenge, facility or project…" />
        </F>
      </div>
      <div className="flex flex-col items-start justify-between gap-4 md:col-span-2 md:flex-row md:items-center">
        <p className="text-xs text-muted-foreground">Your information is kept confidential.</p>
        <Button type="submit" size="lg">Submit Enquiry</Button>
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
