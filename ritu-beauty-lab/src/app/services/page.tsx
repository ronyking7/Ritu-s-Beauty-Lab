import { readServices } from "@/lib/booking";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  const services = readServices();
  
  return (
    <section className="bg-wine min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light mb-6">
            Our Services
          </h1>
          <p className="text-xl text-white opacity-90 max-w-2xl mx-auto">
            Discover our comprehensive range of luxury beauty treatments, 
            each designed to enhance your natural beauty and boost your confidence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="card-luxury group hover:shadow-luxury-lg transition-luxury hover:-translate-y-2">
              {/* Service Image Placeholder */}
              <div className="aspect-video rounded-luxury mb-6 overflow-hidden bg-gradient-to-br from-rose-200 via-pink-200 to-rose-300 flex items-center justify-center">
                <div className="text-center text-luxury-primary">
                  <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-rose-400 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium">{service.name}</p>
                </div>
              </div>
              
              {/* Service Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif text-2xl text-luxury-primary font-medium mb-2">
                    {service.name}
                  </h3>
                  <p className="text-luxury-primary opacity-80 text-sm leading-relaxed">
                    Professional {service.name.toLowerCase()} service with premium products and expert techniques.
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-serif text-luxury-secondary font-light">
                    ${service.price}
                  </div>
                  <Link
                    href={`/booking?serviceId=${service.id}`}
                    className="btn-luxury text-sm"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="card-luxury max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl text-luxury-primary font-light mb-4">
              What to Expect
            </h2>
            <p className="text-luxury-primary opacity-80 text-lg leading-relaxed mb-6">
              All our services include a personalized consultation to understand your preferences and goals. 
              We use only premium, professional-grade products and maintain the highest standards of hygiene and safety.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="font-medium text-luxury-primary">60-90 min</p>
                <p className="text-sm text-luxury-primary opacity-70">Typical duration</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="font-medium text-luxury-primary">Premium</p>
                <p className="text-sm text-luxury-primary opacity-70">Quality products</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="font-medium text-luxury-primary">Expert</p>
                <p className="text-sm text-luxury-primary opacity-70">Professional care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


