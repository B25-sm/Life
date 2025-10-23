export default function LogoList() {
    const logos = [
      { name: "Certified Quality", description: "ISO Certified" },
      { name: "FDA Approved", description: "Medical Grade" },
      { name: "WQA Certified", description: "Water Quality Association" },
      { name: "CE Marked", description: "European Standards" },
      { name: "NSF Certified", description: "National Sanitation Foundation" }
    ]
  
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our water ionizers are certified and trusted by customers worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
            {logos.map((logo, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  {logo.name}
                </h3>
                <p className="text-xs text-gray-600">
                  {logo.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }