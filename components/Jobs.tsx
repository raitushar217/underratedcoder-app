import { ArrowLeft, ExternalLink, Check, Code, Users, Briefcase, Send, FileText } from "lucide-react";
import { Button } from "./ui/button";

interface JobsProps {
  onBack: () => void;
}

export function Jobs({ onBack }: JobsProps) {
  return (
    <div className="w-full max-w-sm mx-auto min-h-screen bg-black text-white overflow-hidden">
      {/* Status Bar */}
      <div className="bg-black h-8 flex items-center justify-between px-6">
        <div className="text-white text-sm font-medium">9:41</div>
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-1 h-3 bg-white/60 rounded-full"></div>
            <div className="w-1 h-3 bg-white/80 rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
          <div className="w-6 h-3 bg-yellow-400 rounded-sm relative">
            <div className="w-1 h-1 bg-black rounded-full absolute right-0.5 top-1"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-black px-6 py-5 flex items-center justify-between border-b border-gray-800">
        <Button 
          variant="ghost" 
          size="sm" 
          className="p-3 min-w-[48px] min-h-[48px] rounded-2xl"
          onClick={onBack}
        >
          <ArrowLeft className="w-7 h-7 text-white" />
        </Button>
        <h1 className="text-white text-xl font-bold">Jobs & Opportunities</h1>
        <div className="w-12"></div>
      </header>

      <div className="px-6 py-8 space-y-10">
        {/* Internship Section */}
        <div>
          {/* Internship Header */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-white text-2xl font-black">Internship</h2>
              <p className="text-gray-400 text-base font-medium">Internship Opportunities</p>
            </div>
          </div>

          {/* Main Internship Banner */}
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 mb-8 text-center">
            <h1 className="text-white text-3xl font-black mb-4">Kickstart Your Career With Us</h1>
            <p className="text-gray-400 text-lg font-medium leading-relaxed">
              Explore our internship opportunities and join an innovative team dedicated to building the future.
            </p>
          </div>

          {/* Internship Cards */}
          <div className="space-y-6">
            {/* Technical Internship Card */}
            <div className="bg-gray-900 rounded-3xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mr-5">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black">Technical Internship</h3>
                  <p className="text-gray-400 text-base font-medium">For aspiring developers, engineers, and data scientists.</p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-white font-bold mb-5 text-lg">What You'll Gain</h4>
                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Hands-On Project Experience:</span>
                      <span className="text-gray-400 text-base font-medium"> Contribute to live codebases and real-world products.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Expert Mentorship:</span>
                      <span className="text-gray-400 text-base font-medium"> Learn directly from our senior engineering team.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Pathway to Full-Time:</span>
                      <span className="text-gray-400 text-base font-medium"> Standout interns are fast-tracked for job opportunities.</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-yellow-400 text-black hover:bg-yellow-300 py-5 rounded-2xl font-bold text-lg min-h-[56px]">
                Apply for Tech Role
                <ExternalLink className="w-5 h-5 ml-3" />
              </Button>
            </div>

            {/* Non-Technical Internship Card */}
            <div className="bg-gray-900 rounded-3xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mr-5">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black">Non-Technical Internship</h3>
                  <p className="text-gray-400 text-base font-medium">For future leaders in marketing, sales, and design.</p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-white font-bold mb-5 text-lg">What You'll Gain</h4>
                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Real-World Business Impact:</span>
                      <span className="text-gray-400 text-base font-medium"> Work on campaigns and strategies that drive growth.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Guidance from Industry Leaders:</span>
                      <span className="text-gray-400 text-base font-medium"> Be mentored by experts in their fields.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold text-base">Professional Development:</span>
                      <span className="text-gray-400 text-base font-medium"> Build a strong foundation for your corporate career.</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-yellow-400 text-black hover:bg-yellow-300 py-5 rounded-2xl font-bold text-lg min-h-[56px]">
                Apply for Non-Tech Role
                <ExternalLink className="w-5 h-5 ml-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Job Referral Section */}
        <div>
          {/* Job Referral Header */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-white text-2xl font-black">Job Referral</h2>
              <p className="text-gray-400 text-base font-medium">Job Referral Program</p>
            </div>
          </div>

          {/* Job Referral Content */}
          <div className="bg-gray-900 rounded-3xl p-8">
            {/* Main Title and Description */}
            <div className="text-center mb-10">
              <h1 className="text-white text-3xl font-black mb-5">Job Referral Program</h1>
              <p className="text-gray-400 text-lg leading-relaxed font-medium">
                We connect talented students like you with exclusive job opportunities at top IT companies. Let us help you get noticed.
              </p>
            </div>

            {/* How Our Referral System Helps You */}
            <div className="mb-8">
              <h3 className="text-white text-lg font-semibold mb-6">How Our Referral System Helps You</h3>
              
              <div className="space-y-6">
                {/* Access Exclusive Opportunities */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Access Exclusive Opportunities:</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Get referred to roles at leading tech companies, including positions that aren't publicly advertised.
                    </p>
                  </div>
                </div>

                {/* Increase Your Visibility */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Increase Your Visibility:</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      A direct referral from our network ensures your profile stands out to recruiters and hiring managers.
                    </p>
                  </div>
                </div>

                {/* Simplify Your Job Hunt */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Simplify Your Job Hunt:</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Fill out one form, and we'll match your profile with suitable openings. No more endless applications.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">
                Ready to land your dream job? Complete the form to enter our referral network.
              </p>
              
              <Button className="w-full bg-yellow-400 text-black hover:bg-yellow-300 py-4 rounded-lg text-base font-medium">
                Get Referred Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}