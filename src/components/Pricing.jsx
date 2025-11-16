'use client';

import { useState } from 'react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      price: isAnnual ? "$19" : "$24",
      period: isAnnual ? "/month (billed yearly)" : "/month (billed monthly)",
      description: "Perfect for individuals and small teams",
      features: [
        "Up to 5 users",
        "Basic analytics",
        "100+ integrations",
        "Email support",
        "1GB storage"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: isAnnual ? "$49" : "$59",
      period: isAnnual ? "/month (billed yearly)" : "/month (billed monthly)",
      description: "Ideal for growing businesses",
      features: [
        "Up to 20 users",
        "Advanced analytics",
        "Unlimited integrations",
        "Priority support",
        "10GB storage",
        "API access"
      ],
      cta: "Try Free for 14 Days",
      popular: true
    },
    {
      name: "Enterprise",
      price: isAnnual ? "$99" : "$119",
      period: isAnnual ? "/month (billed yearly)" : "/month (billed monthly)",
      description: "For large organizations",
      features: [
        "Unlimited users",
        "Premium analytics",
        "Custom integrations",
        "24/7 dedicated support",
        "Unlimited storage",
        "API access",
        "Custom branding"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-primary-dark to-card-gray">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Choose the perfect plan for your team with a 14-day free trial
          </p>
          
          {/* Pricing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`font-medium ${!isAnnual ? 'text-primary-blue' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative rounded-full w-14 h-7 bg-gray-800 focus:outline-none"
              aria-label={`Switch to ${isAnnual ? 'monthly' : 'annual'} billing`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full transition-all duration-300 ${
                isAnnual ? 'left-1 bg-primary-blue' : 'left-8 bg-primary-green'
              }`}></div>
            </button>
            <span className={`font-medium ${isAnnual ? 'text-primary-blue' : 'text-gray-400'}`}>
              Annual <span className="text-primary-green">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`rounded-2xl p-6 md:p-8 border transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-primary-blue bg-gradient-to-b from-card-gray to-black relative order-first md:order-none' 
                  : 'border-gray-800 bg-card-gray'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary-blue text-white text-sm font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-400 block mt-1">{plan.period}</span>
              </div>
              
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-primary-green mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-medium transition-all duration-300 ${
                plan.popular 
                  ? 'bg-gradient-to-r from-primary-blue to-primary-green text-white hover:opacity-90' 
                  : 'border border-gray-700 text-text-light hover:border-primary-blue'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;