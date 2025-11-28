import React from 'react';
import { Check, Car, Truck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Package {
  name: string;
  carPrice: string;
  truckPrice: string;
  features: string[];
}

const Pricing: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const cardsAnimation = useScrollAnimation();
  const addonAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages: Package[] = [
    {
      name: "Level 1",
      carPrice: "$80",
      truckPrice: "$125",
      features: [
        "Snow wash",
        "Interior vacuum & wipe down"
      ]
    },
    {
      name: "Level 2",
      carPrice: "$180",
      truckPrice: "$225",
      features: [
        "Inside & out deep clean",
        "Stain removal",
        "Steam clean",
        "Tire deep clean"
      ]
    },
    {
      name: "Level 3",
      carPrice: "$250",
      truckPrice: "$325",
      features: [
        "Everything from Level 2",
        "Additional paint decontamination",
        "Machine wax"
      ]
    }
  ];

  const addonPackage: Package = {
    name: "Engine Bay Detail",
    carPrice: "$50",
    truckPrice: "$75",
    features: [
      "Additional add-on (only eligible if you have had a lvl 2 detail)"
    ]
  };

  return (
    <section id="pricing" className="py-20 gradient-pricing">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Service Packages
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Choose the perfect package for your vehicle's needs. All packages include
            our satisfaction guarantee and premium products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative gradient-card-hover border-2 p-8 transition-all duration-700 hover:border-white/40 border-gray-800 ${
                cardsAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              {/* Package Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  {pkg.name}
                </h3>

                {/* Dual Price Display */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-900/60 border border-gray-700 p-4 rounded">
                    <div className="flex items-center justify-center mb-2">
                      <Car className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Cars/Small</div>
                    <div className="text-3xl font-bold text-white">{pkg.carPrice}</div>
                  </div>
                  <div className="bg-gray-900/60 border border-gray-700 p-4 rounded">
                    <div className="flex items-center justify-center mb-2">
                      <Truck className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Trucks/Large</div>
                    <div className="text-3xl font-bold text-white">{pkg.truckPrice}</div>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-gray-200 text-base flex items-start">
                    <Check className="w-5 h-5 text-white mr-3 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="https://neridetails.setmore.com/neri"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 text-base font-medium transition-all duration-300 border-2 border-white text-white hover:bg-white hover:text-black block text-center"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        {/* Add-on Card */}
        <div
          ref={addonAnimation.ref}
          className={`max-w-md mx-auto gradient-card-hover border-2 p-8 transition-all duration-700 hover:border-white/40 border-gray-800 ${
            addonAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
          }`}
        >
          {/* Add-on Header */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              {addonPackage.name}
            </h3>

            {/* Dual Price Display */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-900/60 border border-gray-700 p-4 rounded">
                <div className="flex items-center justify-center mb-2">
                  <Car className="w-5 h-5 text-white" />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Cars/Small</div>
                <div className="text-3xl font-bold text-white">{addonPackage.carPrice}</div>
              </div>
              <div className="bg-gray-900/60 border border-gray-700 p-4 rounded">
                <div className="flex items-center justify-center mb-2">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Trucks/Large</div>
                <div className="text-3xl font-bold text-white">{addonPackage.truckPrice}</div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <ul className="space-y-3 mb-8">
            {addonPackage.features.map((feature, featureIndex) => (
              <li key={featureIndex} className="text-gray-200 text-base flex items-start">
                <Check className="w-5 h-5 text-white mr-3 mt-0.5 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="https://neridetails.setmore.com/neri"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 text-base font-medium transition-all duration-300 border-2 border-white text-white hover:bg-white hover:text-black block text-center"
          >
            Add to Service
          </a>
        </div>

        {/* CTA Section */}
        <div
          ref={ctaAnimation.ref}
          className={`text-center mt-20 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-300 mb-8 text-lg">
            Ready to book your service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://neridetails.setmore.com/neri" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-800 text-black hover:text-white px-8 py-4 text-base font-medium transition-all duration-300 text-center">
              Book Online
            </a>
            <a href="tel:+19498266619" className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-base font-medium transition-all duration-300 text-center">
              Call (949)826-6619
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;