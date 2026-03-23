import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Headset, BookOpen, MonitorSmartphone } from "lucide-react";
import Book3D from "../Book3d/Book3d";

const features = [
  {
    icon: <MonitorSmartphone size={20} className="text-orange-600" />, 
    title: "User-Friendly Interface", 
    description: "Seamless shopping experience with easy navigation.",
    borderColor: "border-orange-500",
    shadowColor: "shadow-orange-500"
  },
  {
    icon: <ShieldCheck size={20} className="text-blue-600" />, 
    title: "Secure Payment", 
    description: "Safe and encrypted transactions for worry-free purchases.",
    borderColor: "border-blue-500",
    shadowColor: "shadow-blue-500"
  },
  {
    icon: <Headset size={20} className="text-green-600" />, 
    title: "24/7 Support", 
    description: "Get assistance anytime from our dedicated team.",
    borderColor: "border-green-500",
    shadowColor: "shadow-green-500"
  },
  {
    icon: <BookOpen size={20} className="text-purple-600" />, 
    title: "Book Suggestions", 
    description: "Personalized recommendations based on your interests.",
    borderColor: "border-purple-500",
    shadowColor: "shadow-purple-500"
  }
];

export default function StoreFeatures() {
  return (
    <div className="py-6 px-4 md:px-12 flex flex-col md:flex-row items-center justify-between">
      {/* Left Section - Features */}
      <div className="flex flex-col items-start w-full md:w-1/2">
        <motion.h2
          className="text-xl font-bold text-left text-gray-900"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
         Unveiling Our Store's Key Features
        </motion.h2>

        <div className="mt-4 flex flex-col items-start gap-2 w-full">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`group flex items-center justify-between p-3 border-2 ${feature.borderColor} rounded-md shadow-lg w-3/5 max-w-sm self-start transition-all duration-300 hover:border-white hover:shadow-[0px_0px_15px_5px_${feature.shadowColor}]`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="flex flex-col items-center text-center flex-1">
                <h3 className="text-md font-semibold">{feature.title}</h3>
                <p className="text-gray-700 text-xs mt-1">{feature.description}</p>
              </div>
              <div className="ml-4 flex items-center">{feature.icon}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Section - 3D Book */}
      <div className="w-full md:w-1/2 flex justify-center">
        <Book3D />
      </div>
    </div>
  );
}