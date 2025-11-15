"use client";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  serviceId: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
});

type FormValues = z.infer<typeof schema>;

export function BookingForm() {
  const search = useSearchParams();
  const defaultServiceId = search.get("serviceId") ?? "";
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { serviceId: defaultServiceId },
  });

  const [services, setServices] = useState<{ id: string; name: string; price: number }[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const date = watch("date");

  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((d) => setServices(d.services ?? []))
      .catch(() => setServices([]));
  }, []);

  useEffect(() => {
    if (!date) return;
    fetch(`/api/appointments?date=${date}`)
      .then((r) => r.json())
      .then((d) => setSlots(d.slots ?? []))
      .catch(() => setSlots([]));
  }, [date]);

  const onSubmit = async (values: FormValues) => {
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "Booking failed");
      return;
    }
    alert("Appointment booked! A confirmation email will be sent shortly.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Name</label>
          <input className="input-luxury" {...register("name")} />
          {errors.name && <p className="text-sm text-red-600 mt-2">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Email</label>
          <input type="email" className="input-luxury" {...register("email")} />
          {errors.email && <p className="text-sm text-red-600 mt-2">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Phone</label>
          <input type="tel" className="input-luxury" {...register("phone")} />
          {errors.phone && <p className="text-sm text-red-600 mt-2">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Service</label>
          <select className="input-luxury" {...register("serviceId")}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (${s.price})
              </option>
            ))}
          </select>
          {errors.serviceId && <p className="text-sm text-red-600 mt-2">{errors.serviceId.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Date</label>
          <input type="date" className="input-luxury" {...register("date")} />
          {errors.date && <p className="text-sm text-red-600 mt-2">{errors.date.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-luxury-primary mb-2">Time</label>
          <select className="input-luxury" {...register("time")}>
            <option value="">Select a time</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && <p className="text-sm text-red-600 mt-2">{errors.time.message}</p>}
        </div>
      </div>
      
      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-luxury w-full sm:w-auto disabled:opacity-60"
        >
          {isSubmitting ? "Booking..." : "Book Appointment"}
        </button>
      </div>
    </form>
  );
}


