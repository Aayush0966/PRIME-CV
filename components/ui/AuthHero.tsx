import { FileText, Star, Briefcase } from 'lucide-react';
import Image from 'next/image';
import logo from '@/public/image.png';

const AuthHero = () => {
  return (
    <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-primary via-purple-600 to-blue-600">
      {/* Animated background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-10 -left-10 bg-white/10 rounded-full mix-blend-overlay animate-pulse" />
        <div className="absolute w-96 h-96 -bottom-10 -right-10 bg-white/10 rounded-full mix-blend-overlay animate-pulse delay-300" />
        <div className="absolute top-1/4 left-1/4 w-12 h-12 border-4 border-white/20 rounded-lg animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-8 h-8 bg-white/20 rounded-full animate-float-delay" />
        <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-white/20 rotate-45 animate-float" />
      </div>
      
      {/* Brand and Welcome Content */}
      <div className="relative flex flex-col justify-center items-center w-full p-12 text-white">
        <div className="mb-12 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-center space-x-3">
            <Image src={logo} alt="PRIME CV Logo" width={100} height={100} />
            <h1 className="text-4xl font-bold">PRIME CV</h1>
          </div>
          <p className="text-lg text-center mt-2">Building tomorrow&apos;s careers, today</p>
        </div>

        <div className="max-w-md space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
              Craft Your Future
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Elevate your career with our AI-powered resume builder, trusted by thousands of professionals.
            </p>
          </div>

          <FeatureList />
        </div>
      </div>
    </div>
  );
};

const FeatureList = () => {
  const features = [
    { icon: Star, title: 'AI-Powered Optimization', description: 'Smart suggestions to enhance your resume', hoverColor: 'yellow-300' },
    { icon: FileText, title: 'Modern Templates', description: 'ATS-friendly, professional designs', hoverColor: 'green-300' },
    { icon: Briefcase, title: 'Career Insights', description: 'Real-time job market analysis', hoverColor: 'blue-300' },
  ];

  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <div key={index} className="flex items-center space-x-4 group p-4 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-default">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <feature.icon className={`w-6 h-6 group-hover:text-${feature.hoverColor} transition-colors duration-300`} />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-1">{feature.title}</h3>
            <p className="text-white/80">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AuthHero;
