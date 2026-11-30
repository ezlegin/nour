import {
  CookingPot,
  Hammer,
  Microwave,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Utensils,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/shop/SectionHeading";

type Feature = { icon: LucideIcon; label: string; title: string; text: string };

/** What every Nour piece can take, from the factory's care sheet. */
const FEATURES: Feature[] = [
  { icon: Utensils, label: "Food safe", title: "سالم برای غذا", text: "لعاب بهداشتی، مناسب مواد غذایی." },
  { icon: ShieldCheck, label: "Scratch resistant", title: "مقاوم در برابر خط و خش", text: "بی‌خط‌وخش زیر قاشق و چنگال." },
  { icon: Hammer, label: "Physical strength", title: "استحکام بالا", text: "محکم در برابر ضربه، دیر لب‌پَر می‌شود." },
  { icon: WashingMachine, label: "Dishwasher safe", title: "ماشین ظرفشویی", text: "شستشوی روزانه در ماشین ظرفشویی." },
  { icon: Sparkles, label: "Easy cleaning", title: "شستشوی آسان", text: "با هر مایع ظرفشویی تمیز می‌شود." },
  { icon: Microwave, label: "Microwave safe", title: "مایکروویو", text: "برای گرم کردن غذا در مایکروویو." },
  { icon: CookingPot, label: "Oven safe", title: "فر و آون", text: "قابل استفاده در فر، آون و توستر." },
  { icon: Snowflake, label: "Freezer safe", title: "یخچال و فریزر", text: "نگهداری غذا در یخچال و فریزر." },
];

export default function CareFeatures() {
  return (
    <section className="shell grid gap-10 pb-16 pt-6 lg:grid-cols-[0.75fr_1.6fr] lg:gap-14 lg:pb-24">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          index="۰۵"
          eyebrow="کیفیت و نگهداری"
          title={<>برای هر روزِ سفره.</>}
          description="ظرفی که فقط برای مهمانی کنار گذاشته نمی‌شود. پرسلین چینی نور در کوره پخته و لعاب داده می‌شود تا هر روز به کار بیاید: غذای مانده را در یخچال نگه می‌دارد، در مایکروویو و فر گرم می‌کند، و بعد از شام بی‌دردسر در ماشین ظرفشویی می‌رود. لعابش زیر قاشق و چنگال خط نمی‌افتد و بدنه‌اش در برابر ضربه‌های روزمره محکم می‌ماند. همه‌ی ظروف ما، سفید یا رنگی، این ویژگی‌ها را دارند."
        />
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, label, title, text }) => (
          <li
            key={label}
            className="flex items-center gap-3.5 rounded-3xl border border-brand-ink/8 bg-brand-cream p-4"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-brand-ink/10 bg-brand-paper text-brand-ink/75">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.9rem] font-bold">{title}</span>
              <span className="mt-1 block truncate text-[0.8rem] leading-6 text-brand-ink/60" title={text}>{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
