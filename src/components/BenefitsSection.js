export default function BenefitsSection() {
    const benefits = [
      {
        title: "Antioxidant Power",
        description: "Hydrogen water provides powerful antioxidants that help neutralize free radicals in your body.",
        color: "bg-black",
        icon: "⚡"
      },
      {
        title: "Better Hydration",
        description: "Smaller water clusters are more easily absorbed by your cells for superior hydration.",
        color: "bg-blue-600",
        icon: "💧"
      },
      {
        title: "pH Balance",
        description: "Alkaline water helps maintain optimal pH levels in your body for better health.",
        color: "bg-cyan-500",
        icon: "⚖️"
      },
      {
        title: "Energy Boost",
        description: "Regular consumption of hydrogen water can increase your energy levels naturally.",
        color: "bg-green-600",
        icon: "🔋"
      },
      {
        title: "Anti-Aging",
        description: "Reduce oxidative stress and slow down the aging process with hydrogen water.",
        color: "bg-purple-600",
        icon: "✨"
      },
      {
        title: "Immune Support",
        description: "Strengthen your immune system with the antioxidant properties of hydrogen water.",
        color: "bg-red-600",
        icon: "🛡️"
      },
      {
        title: "Digestive Health",
        description: "Improve digestion and gut health with alkaline water's beneficial properties.",
        color: "bg-orange-600",
        icon: "🍃"
      },
      {
        title: "Mental Clarity",
        description: "Enhanced cognitive function and mental clarity through better hydration and pH balance.",
        color: "bg-indigo-600",
        icon: "🧠"
      }
    ]
  
    return (
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Discover How You Will Benefit From Live Hydrogen Water™
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the transformative power of hydrogen water with our premium ionizers
            </p>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className={`${benefit.color} rounded-2xl p-6 text-white transform hover:scale-105 transition-transform duration-300`}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-sm opacity-90">{benefit.description}</p>
              </div>
            ))}
          </div>
  
          <div className="text-center mt-12">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
              Learn More About Benefits
            </button>
          </div>
        </div>
      </section>
    )
  }