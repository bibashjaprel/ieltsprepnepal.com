import Image from "next/image";
import type { Testimonial } from "@/data/types";
import { Card } from "@/components/Card";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start gap-4">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-teal-100">
          <Image
            src={testimonial.avatarSrc}
            alt=""
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-semibold text-slate-900">{testimonial.name}</p>
          <p className="text-sm text-slate-600">
            {testimonial.role} · {testimonial.city}
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-700">
            Overall band {testimonial.bandScore}
          </p>
        </div>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
        “{testimonial.quote}”
      </blockquote>
    </Card>
  );
}
