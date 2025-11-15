import Link from "next/link";
import Gallery from "@/components/Gallery";


export default function Home() {
  return (
    <section className="bg-wine min-h-screen">
      {/* Intro section with luxury card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="card-luxury">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-primary font-light leading-tight">
                  Transform Your Look Today
                </h1>
                <p className="text-lg md:text-xl text-luxury-primary font-sans leading-relaxed opacity-90">
                  Experience luxury beauty services in an elegant, intimate setting. 
                  From eyelash extensions to party makeup, we bring out your natural beauty with expert precision and artistic flair.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking" className="btn-luxury inline-block text-center">
                  Book Appointment
                </Link>
                <Link href="/services" className="btn-outline-luxury inline-block text-center">
                  View Services
                </Link>
              </div>
            </div>
            
         
         {/* Right side - Auto-sliding gallery */}
        <Gallery />
        </div>
        </div>
      </div>
      
      {/* Features section */}
      <div className="bg-blush py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-primary font-light mb-4">
              Why Choose Ritu's Beauty Lab?
            </h2>
            <p className="text-lg text-luxury-primary opacity-80 max-w-2xl mx-auto leading-relaxed">
              We combine traditional beauty techniques with modern innovations to deliver exceptional results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-luxury-primary">Expert Artistry</h3>
              <p className="text-luxury-primary opacity-80">Professional makeup artists with years of experience and training.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-luxury-primary">Personalized Service</h3>
              <p className="text-luxury-primary opacity-80">Tailored treatments designed to enhance your unique beauty.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-luxury-primary">Premium Quality</h3>
              <p className="text-luxury-primary opacity-80">Only the finest products and latest beauty techniques.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
