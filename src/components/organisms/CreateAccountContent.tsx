"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/atoms/Button";
import MapClient from "@/components/molecules/MapClient";

export function CreateAccountContent() {
  const [selectedRole, setSelectedRole] = React.useState<string>("Advertiser");
  const [currentStep, setCurrentStep] = React.useState<'role' | 'form'>('role');
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoleProceed = () => {
    setCurrentStep('form');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registration attempt:", { selectedRole, ...formData });
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="bg-white rounded-[20px] border border-gray-200 overflow-hidden shadow-2xl">
        <div className="flex h-[700px]">
          {/* Left Section - Promotional */}
          <div className="flex-1 bg-gradient-to-br from-[#7F6AF7] to-[#5A4FCF] p-6 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-3 leading-tight">
                Map Your Reach.<br />
                Maximize Your Impact.
              </h1>
              <p className="text-base text-white/90 mb-6">
                Quickly explore and book hoardings directly from the interactive map.
              </p>
            </div>
            
            {/* Map Interface */}
            <div className="relative rounded-[15px] h-148 overflow-hidden">
              <MapClient className="h-full w-full rounded-[15px]" />
            </div>
          </div>

          {/* Right Section - Registration Form */}
          <div className="flex-1 bg-black p-6 flex flex-col justify-center">
            <div className="max-w-sm mx-auto w-full">
              {/* Logo */}
              <div className="text-center mb-6">
                <Image 
                  src="/media/images/bookadzone-logo.png" 
                  alt="BookAdZone" 
                  width={180} 
                  height={36} 
                  priority 
                  style={{ height: "auto", marginLeft: "100px" }}
                />
              </div>

              {currentStep === 'role' ? (
                // Role Selection Step
                <>
                  {/* Welcome Text */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">Register as</h3>
                  </div>

                  {/* Role Selection */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Role</label>
                      <div className="relative">
                        <select
                          value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}
                          className="w-full h-10 px-4 bg-white border border-gray-300 rounded-[10px] text-black appearance-none focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                        >
                          <option value="Advertiser" className="bg-white text-black">Advertiser</option>
                          <option value="Agency" className="bg-white text-black">Agency</option>
                        </select>
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">▾</span>
                      </div>
                    </div>

                    {/* Proceed Button */}
                    <Button
                      type="button"
                      onClick={handleRoleProceed}
                      className="w-full h-10 bg-white hover:bg-gray-800 text-black font-semibold rounded-[10px] transition-colors duration-200"
                    >
                      Proceed
                    </Button>
                  </div>

                  {/* Login Link */}
                  <div className="mt-6 text-center">
                    <p className="text-gray-300 text-sm">
                      Already an account?{" "}
                      <Link href="/login" className="text-[#7F6AF7] hover:text-[#6B5AE8] font-medium transition-colors">
                        Login
                      </Link>
                    </p>
                  </div>
                </>
              ) : (
                // Registration Form Step
                <>
                  {/* Welcome Text */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">Register as a {selectedRole}</h3>
                  </div>

                  {/* Registration Form */}
                  <form onSubmit={handleRegister} className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-1">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full h-10 px-4 bg-white border border-gray-300 rounded-[10px] text-black placeholder-gray-500 focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                        placeholder="Your Name"
                        required
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-1">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full h-10 px-4 bg-white border border-gray-300 rounded-[10px] text-black placeholder-gray-500 focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                        placeholder="Email Address"
                        required
                      />
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-1">Phone Number</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">+91</span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full h-10 pl-12 pr-4 bg-white border border-gray-300 rounded-[10px] text-black placeholder-gray-500 focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                          placeholder="Phone Number"
                          required
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-1">Password</label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full h-10 px-4 bg-white border border-gray-300 rounded-[10px] text-black placeholder-gray-500 focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                        placeholder="Password"
                        required
                      />
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-1">Confirm Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full h-10 px-4 bg-white border border-gray-300 rounded-[10px] text-black placeholder-gray-500 focus:outline-none focus:border-[#7F6AF7] focus:ring-1 focus:ring-[#7F6AF7]"
                        placeholder="Confirm Password"
                        required
                      />
                    </div>

                    {/* Register Button */}
                    <Button
                      type="submit"
                      className="w-full h-10 bg-white hover:bg-gray-800 text-black font-semibold rounded-[10px] transition-colors duration-200"
                    >
                      Register
                    </Button>
                  </form>

                  {/* Login Link */}
                  <div className="mt-6 text-center">
                    <p className="text-gray-300 text-sm">
                      Already have an account?{" "}
                      <Link href="/login" className="text-[#7F6AF7] hover:text-[#6B5AE8] font-medium transition-colors">
                        Login
                      </Link>
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateAccountContent;
