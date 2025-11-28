import { ArrowLeft, GraduationCap, CheckCircle, MapPin, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface AdmissionsProps {
  onBack: () => void;
}

export function Admissions({ onBack }: AdmissionsProps) {
  const [formData, setFormData] = useState({
    location: "",
    fullName: "",
    whatsappNumber: "",
    city: "",
    tenthPercentage: "",
    twelfthPercentage: "",
    entrancePercentile: "",
    course: "",
    budget: "",
    paymentMode: "",
    timeline: "",
    parentsTalked: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.location || !formData.fullName || !formData.whatsappNumber) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Success message
    toast.success("Application submitted successfully! Our team will contact you soon.");
    
    // Reset form
    setFormData({
      location: "",
      fullName: "",
      whatsappNumber: "",
      city: "",
      tenthPercentage: "",
      twelfthPercentage: "",
      entrancePercentile: "",
      course: "",
      budget: "",
      paymentMode: "",
      timeline: "",
      parentsTalked: ""
    });
  };

  const locations = [
    "Bengaluru", "Chennai", "Dehradun", "Delhi", "Greater Noida", 
    "Hyderabad", "Jaipur", "Mumbai", "Noida", "Pune"
  ];

  const courses = [
    "BA", "BBA", "BCA", "B.Pharma", "B.Com", "B.Sc", "B.Tech", 
    "B.Tech Lateral", "LLB", "MBA", "MBBS", "MCA", "M.Tech", "PGDM", "Other"
  ];

  const budgets = [
    "₹ 80,000 - 1,00,000",
    "₹ 1,00,000 - 1,20,000",
    "₹ 1,20,000 - 1,40,000",
    "₹ 1,40,000 - 1,60,000",
    "₹ 1,60,000 - 1,80,000",
    "₹ 2,00,000 +"
  ];

  const timelines = [
    "Immediate (Next 2-3 Days)",
    "Within 1 Week",
    "Within 2 Weeks",
    "Just Enquiring / Later"
  ];

  return (
    <div className="w-full max-w-sm mx-auto min-h-screen bg-black text-white">
      {/* Status Bar */}
      <div className="bg-black h-6 flex items-center justify-between px-4">
        <div className="text-white text-xs">9:41</div>
        <div className="flex items-center space-x-1">
          <div className="w-4 h-2 bg-yellow-400 rounded-sm"></div>
          <div className="text-white text-xs">100%</div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-black px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <Button 
          variant="ghost" 
          size="sm" 
          className="p-0"
          onClick={onBack}
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </Button>
        <h1 className="text-white text-lg">College Admission</h1>
        <div className="w-6"></div>
      </header>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 pb-24">
        {/* Page Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-9 h-9 text-black" />
          </div>
          <h2 className="text-white text-2xl font-bold mb-3">College Admissions - 2025</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Complete the form and our expert counsellors will reach out with tailored options, fee plans, and timelines
          </p>
        </div>

        {/* Admission Form */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="mb-6">
            <h3 className="text-white text-xl font-bold mb-2">Admission Form</h3>
            <p className="text-gray-400 text-sm">Fill this quick form — it takes less than 2 minutes.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* College Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="text-white text-sm font-medium">
                College Location <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.location} onValueChange={(value) => setFormData({...formData, location: value})}>
                <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white text-sm font-medium">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
            </div>

            {/* WhatsApp Number */}
            <div className="space-y-2">
              <Label htmlFor="whatsappNumber" className="text-white text-sm font-medium">
                WhatsApp Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="whatsappNumber"
                type="tel"
                placeholder="+91 12345-67890"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({...formData, whatsappNumber: e.target.value})}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
            </div>

            {/* Address (City) */}
            <div className="space-y-2">
              <Label htmlFor="city" className="text-white text-sm font-medium">
                Address (City)
              </Label>
              <Input
                id="city"
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
            </div>

            {/* Academic Performance */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tenthPercentage" className="text-white text-sm font-medium">
                  10th Percentage (%)
                </Label>
                <Input
                  id="tenthPercentage"
                  type="number"
                  placeholder="e.g. 85"
                  value={formData.tenthPercentage}
                  onChange={(e) => setFormData({...formData, tenthPercentage: e.target.value})}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twelfthPercentage" className="text-white text-sm font-medium">
                  12th Percentage (%)
                </Label>
                <Input
                  id="twelfthPercentage"
                  type="number"
                  placeholder="e.g. 88"
                  value={formData.twelfthPercentage}
                  onChange={(e) => setFormData({...formData, twelfthPercentage: e.target.value})}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="entrancePercentile" className="text-white text-sm font-medium">
                  Entrance Exam (%)
                </Label>
                <Input
                  id="entrancePercentile"
                  type="text"
                  placeholder="JEE / NEET / CUET etc."
                  value={formData.entrancePercentile}
                  onChange={(e) => setFormData({...formData, entrancePercentile: e.target.value})}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Course Applying For */}
            <div className="space-y-2">
              <Label htmlFor="course" className="text-white text-sm font-medium">
                Course Applying for
              </Label>
              <Select value={formData.course} onValueChange={(value) => setFormData({...formData, course: value})}>
                <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((course) => (
                    <SelectItem key={course} value={course}>{course}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* College Budget */}
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-white text-sm font-medium">
                College Budget (per year)
              </Label>
              <Select value={formData.budget} onValueChange={(value) => setFormData({...formData, budget: value})}>
                <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((budget) => (
                    <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Mode of Fees Payment */}
            <div className="space-y-3">
              <Label className="text-white text-sm font-medium">
                Mode of Fees Payment
              </Label>
              <RadioGroup 
                value={formData.paymentMode}
                onValueChange={(value) => setFormData({...formData, paymentMode: value})}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg">
                  <RadioGroupItem value="full" id="full" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="full" className="text-white text-sm cursor-pointer flex-1">Full Cash</Label>
                </div>
                <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg">
                  <RadioGroupItem value="loan" id="loan" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="loan" className="text-white text-sm cursor-pointer flex-1">Education Loan</Label>
                </div>
                <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg">
                  <RadioGroupItem value="bihar" id="bihar" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="bihar" className="text-white text-sm cursor-pointer flex-1">Bihar Student Credit Card</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Admission Timeline */}
            <div className="space-y-2">
              <Label htmlFor="timeline" className="text-white text-sm font-medium">
                Admission Timeline
              </Label>
              <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  {timelines.map((timeline) => (
                    <SelectItem key={timeline} value={timeline}>{timeline}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Parents Talked */}
            <div className="space-y-3">
              <Label className="text-white text-sm font-medium">
                Have You Talked To Your Parents About Admission?
              </Label>
              <RadioGroup 
                value={formData.parentsTalked}
                onValueChange={(value) => setFormData({...formData, parentsTalked: value})}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg">
                  <RadioGroupItem value="yes" id="yes" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="yes" className="text-white text-sm cursor-pointer flex-1">Yes, Parents Are Ready</Label>
                </div>
                <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg">
                  <RadioGroupItem value="no" id="no" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="no" className="text-white text-sm cursor-pointer flex-1">Not Yet</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full bg-yellow-400 text-black hover:bg-yellow-500 py-6 rounded-xl text-base font-bold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Submit Application
            </Button>
          </form>
        </div>

        {/* Main Header Section */}
        <div className="space-y-6 mt-8">
          <div className="text-center">
            <h2 className="text-white text-2xl font-bold mb-4">
              Your Trusted Partner for Direct College Admissions in India
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Navigating the college admission landscape in India can be overwhelming. At Underrated Coder, we simplify this journey. Our team of experienced education consultants provides personalized counselling to help students and parents find the perfect university. We specialize in securing "direct admission" into top-tier private colleges and universities across the country for the 2026 academic batch.
            </p>
          </div>

          {/* Admission Guidance Section */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-white text-xl font-bold mb-4">
              Admission Guidance for a Wide Range of Courses
            </h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              We offer expert admission support for some of the most sought-after undergraduate and postgraduate programs in India, including:
            </p>

            <div className="space-y-4">
              {/* B.Tech */}
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white font-semibold">B.Tech (Engineering):</span>
                  <span className="text-gray-400 text-sm ml-2">
                    Gain admission in top engineering colleges for branches like Computer Science (CSE), AI & Machine Learning, Data Science, and Electronics.
                  </span>
                </div>
              </div>

              {/* MBA */}
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white font-semibold">MBA (Management):</span>
                  <span className="text-gray-400 text-sm ml-2">
                    Secure your seat in leading business schools for specializations in Finance, Marketing, HR, and Operations, even with a low percentile in entrance exams.
                  </span>
                </div>
              </div>

              {/* BBA & BCA */}
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white font-semibold">BBA & BCA:</span>
                  <span className="text-gray-400 text-sm ml-2">
                    Find the best colleges for Bachelor of Business Administration and Bachelor of Computer Applications to build a strong foundation for your career.
                  </span>
                </div>
              </div>

              {/* Law & Other Professional Courses */}
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white font-semibold">Law & Other Professional Courses:</span>
                  <span className="text-gray-400 text-sm ml-2">
                    We also provide guidance for direct admission in Law programs (LLB / BA LLB) and other professional degrees.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Section */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-white text-xl font-bold mb-4">
              Why Choose Our Admission Counselling Service?
            </h3>
            
            <div className="mb-6">
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Our pan-India network and deep understanding of the admission process in major educational hubs like{" "}
                <span className="text-yellow-400 font-medium">Delhi NCR, Bangalore, Pune, Mumbai, and Hyderabad</span>{" "}
                give us a unique edge. We provide one-on-one guidance, from university selection and application support to navigating the complexities of "management quota admissions". Our mission is to ensure you find the right college that aligns with your career aspirations.
              </p>
            </div>

            <div className="bg-yellow-400 rounded-xl p-4">
              <p className="text-black text-sm font-semibold text-center leading-relaxed">
                Fill out the form above to start a conversation with our admission experts today and take the first confident step towards a bright academic future.
              </p>
            </div>
          </div>

          {/* Cities We Serve */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-white text-xl font-bold mb-4 flex items-center">
              <MapPin className="w-5 h-5 text-yellow-400 mr-2" />
              Cities We Serve
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {locations.map((location) => (
                <div key={location} className="bg-gray-800 rounded-lg p-3 text-center">
                  <span className="text-white text-sm font-medium">{location}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-6">
            <GraduationCap className="w-12 h-12 text-black mx-auto mb-3" />
            <h3 className="text-black text-xl font-bold mb-2">Ready to Get Started?</h3>
            <p className="text-black/80 text-sm mb-4">
              Our counsellors are available to help you find the perfect college match
            </p>
            <Button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-black text-yellow-400 hover:bg-gray-900 px-8 py-3 rounded-xl font-bold"
            >
              Fill Application Form ↑
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
