import { BookingForm } from "@/components/BookingForm";
import AvailableSlots from "@/components/AvailableSlots";

export default function BookingPage() {
  return (
    <section className="bg-wine min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light mb-6">
            Book Your Appointment
          </h1>
          <p className="text-xl text-white opacity-90 max-w-2xl mx-auto">
            Fill in your details and choose an available time slot. 
            We'll confirm your booking and send you all the details you need.
          </p>
        </div>

        {/* Available Slots */}
        <div className="card-luxury mb-12">
          <h2 className="font-serif text-2xl text-luxury-primary font-light mb-4">Available Times</h2>
          <AvailableSlots />
        </div>

        {/* Booking Form Card */}
        <div className="card-luxury">
          <BookingForm />
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="card-luxury">
            <h3 className="font-serif text-2xl text-luxury-primary font-light mb-4">
              Before Your Visit
            </h3>
            <ul className="space-y-3 text-luxury-primary opacity-80">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-rose-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Arrive 10 minutes early for your appointment
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-rose-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Come with clean, makeup-free skin for best results
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-rose-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Bring any specific inspiration or preferences
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-rose-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Let us know about any allergies or sensitivities
              </li>
            </ul>
          </div>
          
          <div className="card-luxury">
            <h3 className="font-serif text-2xl text-luxury-primary font-light mb-4">
              Contact Information
            </h3>
            <div className="space-y-4 text-luxury-primary opacity-80">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-rose-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>0177 123-4567</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-rose-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@ritusbeautylab.com</span>
              </div>
              <div className="flex items-start">
                <svg className="w-5 h-5 text-rose-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Emil-Gärtner-Straße 7<br /> 70329 Stuttgart-Obertürkheim </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


