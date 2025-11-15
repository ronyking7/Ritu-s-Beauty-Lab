export default function Footer() {
  return (
    <footer className="bg-wine">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-white font-light">Contact</h3>
            <div className="space-y-4 text-white opacity-90">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-rose-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+ (49) 123-4567</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-rose-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@ritusbeautylab.com</span>
              </div>
              <div className="flex items-start">
                <svg className="w-5 h-5 text-rose-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Emil-Gärtner-Straße 7<br />70329 Obertürkheim, Stuttgart</span>
              </div>
            </div>
          </div>
          
          {/* Rating Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-white font-light">Customer Reviews</h3>
            <div className="space-y-4">
              <div className="flex items-center mb-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2 text-white opacity-90 text-sm">4.9/5</span>
              </div>
              <div className="space-y-3">
                <div className="bg-wine-800 bg-opacity-50 rounded-lg p-4">
                  <p className="text-white opacity-90 text-sm italic">
                    "Absolutely stunning work! Ritu transformed my look for my wedding day. 
                    The attention to detail and professionalism was exceptional."
                  </p>
                  <p className="text-rose-400 text-xs mt-2">- Sarah M.</p>
                </div>
                <div className="bg-wine-800 bg-opacity-50 rounded-lg p-4">
                  <p className="text-white opacity-90 text-sm italic">
                    "Best eyelash extensions I've ever had! They lasted for weeks and looked so natural. 
                    Highly recommend Ritu's Beauty Lab!"
                  </p>
                  <p className="text-rose-400 text-xs mt-2">- Jennifer L.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-wine-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-serif text-white text-lg">
              Ritu's Beauty Lab
            </div>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <a href="mailto:info@ritusbeautylab.com" className="nav-link text-white-on-wine">Contact</a>
              <a href="#" className="nav-link text-white-on-wine">Rating</a>
            </div>
            <div className="text-white opacity-70 text-sm mt-4 md:mt-0 text-center md:text-right">
              © {new Date().getFullYear()} Ritu's Beauty Lab. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


