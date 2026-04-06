"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters.").max(120),
  email: z.email({ message: "Enter a valid email." }),
  goal: z.string().min(1, "Please select your goal."),
  message: z.string().min(10, "Minimum 10 characters.").max(4000),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactValues) => {
    setLoading(true);

    // 🔌 Connect to backend / API / email service
    console.log(data);

    await new Promise((r) => setTimeout(r, 1000)); // simulate API

    setLoading(false);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

      {/* Success */}
      {isSubmitSuccessful && (
        <p className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
          ✅ Message sent. We’ll contact you shortly.
        </p>
      )}

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input
          {...register("name")}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
        />
        {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
        />
        {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
      </div>

      {/* Goal (🔥 important) */}
      <div>
        <label className="block text-sm font-medium text-slate-700">
          What do you need help with?
        </label>
        <select
          {...register("goal")}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        >
          <option value="">Select an option</option>
          <option value="mock">IELTS Mock Test</option>
          <option value="writing">Writing Evaluation</option>
          <option value="coaching">Full Coaching</option>
        </select>
        {errors.goal && <p className="text-sm text-red-600">{errors.goal.message}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-slate-700">Message</label>
        <textarea
          rows={5}
          {...register("message")}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
        />
        {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
      </div>

      {/* CTA */}
      <Button
        type="submit"
        variant="primary"
        className="w-full sm:w-auto"
        disabled={loading}
      >
        {loading ? "Sending..." : "Get Help / Book Guidance"}
      </Button>

      {/* Trust */}
      <p className="text-xs text-slate-500">
        We usually respond within 24 hours. No spam.
      </p>
    </form>
  );
}
