"use client";
import { useEffect, useState } from "react";

type Appointment = {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  createdAt: string;
};

export default function AdminPage() {
  const [token, setToken] = useState<string>("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [error, setError] = useState<string>("");

  const load = async (t: string) => {
    setError("");
    const res = await fetch("/api/admin/appointments", {
      headers: { Authorization: `Bearer ${t}` },
    });
    if (!res.ok) {
      setError("Unauthorized or failed to load.");
      setAppointments([]);
      return;
    }
    const data = await res.json();
    setAppointments(data.appointments || []);
  };

  return (
    <section className="bg-wine min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            Admin Dashboard
          </h1>
          <p className="text-xl text-white opacity-90 max-w-2xl mx-auto">
            Enter your admin password to view and manage appointments.
          </p>
        </div>

        {/* Admin Access Card */}
        <div className="card-luxury max-w-md mx-auto mb-12">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-luxury-primary mb-2">Admin Password</label>
              <input
                type="password"
                placeholder="Enter admin password"
                className="input-luxury"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
            </div>
            <button
              className="btn-luxury w-full"
              onClick={() => load(token)}
            >
              Unlock Dashboard
            </button>
            {error && <p className="text-red-600 text-sm">{error}</p>}
          </div>
        </div>

        {/* Appointments List */}
        {appointments.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-white font-light text-center">
              Appointments ({appointments.length})
            </h2>
            <div className="grid gap-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="card-luxury">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl text-luxury-primary font-medium">
                        {appointment.name}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-luxury-primary opacity-80 text-sm">
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {appointment.date} at {appointment.time}
                        </span>
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          {appointment.email}
                        </span>
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          {appointment.phone}
                        </span>
                      </div>
                      <div className="text-luxury-secondary text-sm font-medium">
                        Service: {appointment.serviceId}
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <div className="text-xs text-luxury-primary opacity-60">
                        Booked: {new Date(appointment.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {appointments.length === 0 && !error && token && (
          <div className="card-luxury max-w-md mx-auto text-center">
            <p className="text-luxury-primary opacity-80">No appointments found.</p>
          </div>
        )}
      </div>
    </section>
  );
}


