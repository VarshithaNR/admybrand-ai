'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, Check, Star, Play, ArrowRight, Menu, X, Zap, Target, BarChart3, Users, Shield, Rocket, Mail, Phone, MapPin, Twitter, Linkedin, Github, Facebook } from 'lucide-react';

const Button = ({ children, variant = 'primary', size = 'md', className = '', onClick, ...props }: any) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white hover:from-indigo-600 hover:to-pink-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5',
    secondary: 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 hover:text-pink-200',
    outline: 'border-2 border-indigo-400 text-indigo-400 hover:bg-indigo-500 hover:text-white',
    ghost: 'text-gray-300 hover:text-indigo-300 hover:bg-indigo-500/10'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = '', hover = true, glass = false }: any) => {
  const baseClasses = 'rounded-2xl p-6 transition-all duration-300';
  const glassClasses = glass ? 
    'glass hover:border-indigo-400/30' : 
    'bg-slate-800 shadow-lg';
  const hoverClasses = hover ? 
    'hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)] hover:-translate-y-1' : '';
  
  return (
    <div className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

const Modal = ({ isOpen, onClose, children, title }: any) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-800 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl border border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const AnimatedCounter = ({ end, duration = 2000 }: any) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);
  
  return <span>{count.toLocaleString()}</span>;
};

const TestimonialCard = ({ name, role, company, content, avatar, rating }: any) => (
  <Card className="text-center min-w-[300px] bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
    <div className="flex justify-center mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
      ))}
    </div>
    <p className="text-gray-300 mb-6 italic">"{content}"</p>
    <div className="flex items-center justify-center">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4 border-2 border-indigo-400" />
      <div>
        <h4 className="font-semibold text-white">{name}</h4>
        <p className="text-sm text-gray-400">{role} at {company}</p>
      </div>
    </div>
  </Card>
);

const FAQItem = ({ question, answer, isOpen, onToggle }: any) => (
  <div className="border-b border-slate-700 py-4">
    <button
      onClick={onToggle}
      className="flex justify-between items-center w-full text-left"
    >
      <h3 className="text-lg font-semibold text-white">{question}</h3>
      <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    {isOpen && (
      <div className="mt-4 text-gray-300">
        <p>{answer}</p>
      </div>
    )}
  </div>
);

const PricingCard = ({ title, price, period, features, isPopular, buttonText, onSelect, className = '' }: any) => (
  <Card className={`relative ${isPopular ? 'border-2 border-indigo-500 shadow-[0_0_30px_-10px_rgba(99,102,241,0.5)]' : ''} ${className}`}>
    {isPopular && (
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <span className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </span>
      </div>
    )}
    <div className="text-center mb-6">
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <div className="mb-4">
        <span className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">${price}</span>
        <span className="text-gray-400">/{period}</span>
      </div>
    </div>
    <ul className="space-y-3 mb-8">
      {features.map((feature: string, index: number) => (
        <li key={index} className="flex items-center">
          <Check className="w-5 h-5 text-emerald-400 mr-3" />
          <span className="text-gray-300">{feature}</span>
        </li>
      ))}
    </ul>
    <Button 
      variant={isPopular ? 'primary' : 'outline'} 
      className="w-full"
      onClick={onSelect}
    >
      {buttonText}
    </Button>
  </Card>
);

export default function ADmyBrandLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [contactModal, setContactModal] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechFlow Inc",
      content: "ADmyBRAND AI Suite transformed our marketing strategy. We saw 300% increase in engagement within the first month!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "CEO",
      company: "StartupXYZ",
      content: "The AI-powered insights helped us identify our target audience with incredible precision. Game-changing tool!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Brand Manager",
      company: "Global Brands Co",
      content: "From campaign creation to performance tracking, everything is seamless. Our ROI improved by 250%!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5
    }
  ];
  
  const faqs = [
    {
      question: "How does ADmyBRAND AI Suite work?",
      answer: "Our AI Suite uses advanced machine learning algorithms to analyze your brand data, customer behavior, and market trends to provide actionable insights and automated marketing solutions."
    },
    {
      question: "Can I integrate with my existing tools?",
      answer: "Yes! ADmyBRAND AI Suite integrates with over 100+ popular marketing tools including Google Analytics, Facebook Ads, Mailchimp, Salesforce, and more."
    },
    {
      question: "Is there a free trial?",
      answer: "Absolutely! We offer a 14-day free trial with full access to all features. No credit card required to get started."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We provide 24/7 customer support via chat, email, and phone. Plus, all plans include onboarding assistance and regular training sessions."
    },
    {
      question: "How secure is my data?",
      answer: "We use enterprise-grade security with end-to-end encryption, SOC 2 compliance, and regular security audits to ensure your data is always protected."
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);
  
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ADmyBRAND AI</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors hover-underline">Features</a>
              <a href="#pricing" className="text-white/80 hover:text-white transition-colors hover-underline">Pricing</a>
              <a href="#testimonials" className="text-white/80 hover:text-white transition-colors hover-underline">Reviews</a>
              <a href="#faq" className="text-white/80 hover:text-white transition-colors hover-underline">FAQ</a>
              <Button variant="secondary" size="sm">Sign In</Button>
              <Button size="sm" className="animate-pulse-slow">Get Started</Button>
            </div>
            
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-slate-800">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block text-white/80 hover:text-white">Features</a>
              <a href="#pricing" className="block text-white/80 hover:text-white">Pricing</a>
              <a href="#testimonials" className="block text-white/80 hover:text-white">Reviews</a>
              <a href="#faq" className="block text-white/80 hover:text-white">FAQ</a>
              <div className="flex space-x-4 pt-4">
                <Button variant="secondary" size="sm">Sign In</Button>
                <Button size="sm">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-sm font-semibold mb-8">
              <Zap className="w-4 h-4 mr-2" />
              AI-Powered Marketing Suite
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Brand with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-pink-400 to-amber-300 animate-gradient-x"> AI Magic</span>
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Supercharge your marketing campaigns with our AI-powered suite. Create, optimize, and scale your brand presence with intelligent automation that delivers real results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="text-lg animate-pulse-slow">
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="secondary" size="lg" className="text-lg">
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                <AnimatedCounter end={10000} />+
              </div>
              <div className="text-indigo-200">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                <AnimatedCounter end={250} />%
              </div>
              <div className="text-pink-200">ROI Increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                <AnimatedCounter end={50} />M+
              </div>
              <div className="text-amber-200">Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                <AnimatedCounter end={99} />.9%
              </div>
              <div className="text-emerald-200">Uptime</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powerful Features for Modern Marketers
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Everything you need to create, manage, and optimize your marketing campaigns with AI-powered precision.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: "AI-Powered Targeting",
                description: "Identify and reach your ideal customers with precision targeting powered by machine learning algorithms."
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: "Advanced Analytics",
                description: "Get deep insights into campaign performance with real-time analytics and predictive forecasting."
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Automated Campaigns",
                description: "Set up campaigns once and let AI optimize them continuously for maximum performance."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Audience Insights",
                description: "Understand your audience better with AI-generated personas and behavioral analysis."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Brand Protection",
                description: "Monitor and protect your brand reputation across all digital channels automatically."
              },
              {
                icon: <Rocket className="w-8 h-8" />,
                title: "Growth Acceleration",
                description: "Scale your marketing efforts effortlessly with AI-driven growth strategies and automation."
              }
            ].map((feature, index) => (
              <Card key={index} glass hover className="text-center group">
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-slate-900/50 to-indigo-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Choose Your Growth Plan
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Start free and scale as you grow. All plans include our core AI features with advanced options for enterprises.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              title="Starter"
              price="29"
              period="month"
              features={[
                "Up to 5 campaigns",
                "Basic AI targeting",
                "Standard analytics",
                "Email support",
                "1 team member"
              ]}
              buttonText="Start Free Trial"
              onSelect={() => {}}
              className="hover:border-indigo-400/50"
            />
            
            <PricingCard
              title="Professional"
              price="99"
              period="month"
              isPopular={true}
              features={[
                "Unlimited campaigns",
                "Advanced AI targeting",
                "Real-time analytics",
                "Priority support",
                "Up to 10 team members",
                "Custom integrations",
                "A/B testing suite"
              ]}
              buttonText="Get Started"
              onSelect={() => {}}
            />
            
            <PricingCard
              title="Enterprise"
              price="299"
              period="month"
              features={[
                "Everything in Professional",
                "Custom AI models",
                "White-label options",
                "Dedicated support",
                "Unlimited team members",
                "API access",
                "Custom training"
              ]}
              buttonText="Contact Sales"
              onSelect={() => setContactModal(true)}
              className="hover:border-pink-400/50"
            />
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Loved by Marketing Teams Worldwide
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              See what our customers are saying about their experience with ADmyBRAND AI Suite.
            </p>
          </div>
          
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <TestimonialCard {...testimonials[currentTestimonial]} />
            </div>
          </div>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-indigo-500' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-500/10 via-pink-500/10 to-amber-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Marketing?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join 10,000+ marketers boosting their results with AI
          </p>
          <Button 
            size="lg" 
            className="text-lg shadow-[0_0_30px_-10px_rgba(236,72,153,0.5)] animate-pulse-slow"
          >
            Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-gradient-to-br from-slate-900/50 to-purple-900/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-white/80">
              Everything you need to know about ADmyBRAND AI Suite.
            </p>
          </div>
          
          <Card glass>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </Card>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">ADmyBRAND AI</span>
              </div>
              <p className="text-white/70 mb-4">
                Transforming marketing with AI-powered solutions for modern brands.
              </p>
              <div className="flex space-x-4">
                <Twitter className="w-5 h-5 text-indigo-400 hover:text-indigo-300 cursor-pointer" />
                <Linkedin className="w-5 h-5 text-pink-400 hover:text-pink-300 cursor-pointer" />
                <Github className="w-5 h-5 text-amber-400 hover:text-amber-300 cursor-pointer" />
                <Facebook className="w-5 h-5 text-indigo-400 hover:text-indigo-300 cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-indigo-300">Features</a></li>
                <li><a href="#" className="hover:text-indigo-300">Pricing</a></li>
                <li><a href="#" className="hover:text-indigo-300">API</a></li>
                <li><a href="#" className="hover:text-indigo-300">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-pink-300">About</a></li>
                <li><a href="#" className="hover:text-pink-300">Blog</a></li>
                <li><a href="#" className="hover:text-pink-300">Careers</a></li>
                <li><a href="#" className="hover:text-pink-300">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-center hover:text-amber-300">
                  <Mail className="w-4 h-4 mr-2 text-amber-400" />
                  hello@admybrand.ai
                </li>
                <li className="flex items-center hover:text-amber-300">
                  <Phone className="w-4 h-4 mr-2 text-amber-400" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center hover:text-amber-300">
                  <MapPin className="w-4 h-4 mr-2 text-amber-400" />
                  San Francisco, CA
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-white/60">
            <p>&copy; {new Date().getFullYear()} ADmyBRAND AI Suite. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Contact Modal */}
      <Modal
        isOpen={contactModal}
        onClose={() => setContactModal(false)}
        title="Contact Sales"
      >
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
          />
          <input
            type="text"
            placeholder="Company Name"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
          />
          <textarea
            placeholder="Tell us about your needs..."
            rows={4}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
          ></textarea>
          <Button className="w-full">
            Send Message
          </Button>
        </div>
      </Modal>
    </div>
  );
}