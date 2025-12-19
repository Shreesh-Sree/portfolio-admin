"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { ScaleTouch } from "@/components/motion/ScaleTouch";
import { FiX, FiCheck, FiPhone, FiChevronDown } from "react-icons/fi";
import ReactCountryFlag from "react-country-flag";

// Country codes for phone - using ISO codes for ReactCountryFlag SVG rendering
const COUNTRY_CODES = [
    { code: "+91", country: "India", iso: "IN" },
    { code: "+1", country: "USA/Canada", iso: "US" },
    { code: "+44", country: "UK", iso: "GB" },
    { code: "+61", country: "Australia", iso: "AU" },
    { code: "+971", country: "UAE", iso: "AE" },
    { code: "+65", country: "Singapore", iso: "SG" },
    { code: "+49", country: "Germany", iso: "DE" },
    { code: "+33", country: "France", iso: "FR" },
    { code: "+81", country: "Japan", iso: "JP" },
    { code: "+86", country: "China", iso: "CN" },
    { code: "+82", country: "South Korea", iso: "KR" },
    { code: "+39", country: "Italy", iso: "IT" },
    { code: "+34", country: "Spain", iso: "ES" },
    { code: "+55", country: "Brazil", iso: "BR" },
    { code: "+52", country: "Mexico", iso: "MX" },
    { code: "+7", country: "Russia", iso: "RU" },
    { code: "+27", country: "South Africa", iso: "ZA" },
    { code: "+60", country: "Malaysia", iso: "MY" },
    { code: "+66", country: "Thailand", iso: "TH" },
    { code: "+84", country: "Vietnam", iso: "VN" },
];

// Custom Liquid Glass Country Code Dropdown
interface CountryDropdownProps {
    value: string;
    onChange: (value: string) => void;
}

function CountryCodeDropdown({ value, onChange }: CountryDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const selectedCountry = COUNTRY_CODES.find(c => c.code === value) || COUNTRY_CODES[0];

    const filteredCountries = COUNTRY_CODES.filter(country =>
        country.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.code.includes(searchTerm)
    );

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm("");
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Focus search input when dropdown opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSelect = (code: string) => {
        onChange(code);
        setIsOpen(false);
        setSearchTerm("");
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="h-full flex items-center gap-1.5 px-3 py-3 rounded-xl text-bone text-sm cursor-pointer
                         bg-white/60 border border-white/10
                         hover:border-accent/50 hover:bg-white/10
                         focus:border-accent focus:outline-none
                         transition-all duration-200
                         min-w-[85px] sm:min-w-[95px]"
            >
                <ReactCountryFlag
                    countryCode={selectedCountry.iso}
                    svg
                    style={{ width: '1.2em', height: '1.2em' }}
                />
                <span className="text-bone/90 text-xs sm:text-sm">{selectedCountry.code}</span>
                <FiChevronDown
                    className={`w-3 h-3 text-fog transition-transform duration-200 ml-auto ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {/* Dropdown Menu - Liquid Glass */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-2 w-64 z-[110]
                                 bg-gradient-to-br from-ink/95 via-charcoal/95 to-ink/98
                                 backdrop-blur-2xl
                                 border border-white/15 rounded-xl
                                 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]
                                 overflow-hidden"
                    >
                        {/* Country List - no search, just scroll */}
                        <div
                            className="max-h-60 overflow-y-scroll overscroll-contain py-1"
                            data-lenis-prevent
                            onWheel={(e) => e.stopPropagation()}
                            style={{
                                scrollbarWidth: "none",
                                msOverflowStyle: "none"
                            }}
                        >
                            {COUNTRY_CODES.map((country) => (
                                <button
                                    key={country.code}
                                    type="button"
                                    onClick={() => handleSelect(country.code)}
                                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-left transition-all duration-150 ${value === country.code ? "bg-accent/20 text-accent" : "text-bone/80 hover:bg-white/5 hover:text-bone"}`}
                                >
                                    <ReactCountryFlag
                                        countryCode={country.iso}
                                        svg
                                        style={{ width: '1.2em', height: '1.2em' }}
                                    />
                                    <span className="flex-1 text-sm">{country.country}</span>
                                    <span className="text-xs text-fog">{country.code}</span>
                                    {value === country.code && (
                                        <FiCheck className="w-3.5 h-3.5 text-accent" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Time slots for preferred callback time
const TIME_SLOTS = [
    { value: "", label: "Anytime", icon: "🕐", description: "I'm flexible" },
    { value: "morning", label: "Morning", icon: "🌅", description: "9 AM - 12 PM" },
    { value: "afternoon", label: "Afternoon", icon: "☀️", description: "12 PM - 5 PM" },
    { value: "evening", label: "Evening", icon: "🌆", description: "5 PM - 9 PM" },
];

// Custom Liquid Glass Time Slot Dropdown
interface TimeSlotDropdownProps {
    value: string;
    onChange: (value: string) => void;
}

function TimeSlotDropdown({ value, onChange }: TimeSlotDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedSlot = TIME_SLOTS.find(s => s.value === value) || TIME_SLOTS[0];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (slotValue: string) => {
        onChange(slotValue);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center gap-1.5 px-4 py-3 rounded-xl text-bone text-sm cursor-pointer
                         bg-white/5 border border-white/10
                         hover:border-accent/50 hover:bg-white/10
                         focus:border-accent focus:outline-none
                         transition-all duration-200"
            >
                <span className="text-sm">{selectedSlot.icon}</span>
                <span className="text-bone/90 text-sm ml-1">{selectedSlot.label}</span>
                <FiChevronDown
                    className={`w-3 h-3 text-fog transition-transform duration-200 ml-auto ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {/* Dropdown Menu - Liquid Glass */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 right-0 mt-2 z-[110]
                                 bg-gradient-to-br from-ink/95 via-charcoal/95 to-ink/98
                                 backdrop-blur-2xl
                                 border border-white/15 rounded-xl
                                 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]
                                 max-h-60 overflow-y-auto"
                        data-lenis-prevent
                        onWheel={(e) => e.stopPropagation()}
                        style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                    >
                        {TIME_SLOTS.map((slot) => (
                            <button
                                key={slot.value}
                                type="button"
                                onClick={() => handleSelect(slot.value)}
                                className={`w-full flex items-center gap-2 px-3 py-2 text-left transition-all duration-150 ${value === slot.value ? "bg-accent/20 text-accent" : "text-bone/80 hover:bg-white/5 hover:text-bone"}`}
                            >
                                <span className="text-base">{slot.icon}</span>
                                <div className="flex-1 min-w-0">
                                    <span className="text-sm font-medium truncate">{slot.label}</span>
                                    {slot.description && (
                                        <span className="text-xs text-fog ml-1.5 hidden sm:inline truncate">- {slot.description}</span>
                                    )}
                                </div>
                                {value === slot.value && (
                                    <FiCheck className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface CallbackModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        countryCode: "+91",
        preferredTime: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [phoneError, setPhoneError] = useState("");

    // Validate phone number (only digits, 6-15 characters)
    const validatePhone = (phone: string): boolean => {
        const digitsOnly = phone.replace(/\D/g, "");
        if (digitsOnly.length < 6) {
            setPhoneError("Phone number must be at least 6 digits");
            return false;
        }
        if (digitsOnly.length > 15) {
            setPhoneError("Phone number too long");
            return false;
        }
        setPhoneError("");
        return true;
    };

    // Handle phone input - only allow digits and spaces
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^\d\s]/g, ""); // Only digits and spaces
        setFormData({ ...formData, phone: value });
        if (value.length > 0) {
            validatePhone(value);
        } else {
            setPhoneError("");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate phone before submitting
        if (!validatePhone(formData.phone)) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/callback", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    phone: `${formData.countryCode} ${formData.phone}`,
                    preferredTime: formData.preferredTime,
                    message: formData.message,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to submit request");
            }

            setIsSuccess(true);

            // Close after success message
            setTimeout(() => {
                setIsSuccess(false);
                onClose();
                setFormData({ name: "", phone: "", countryCode: "+91", preferredTime: "", message: "" });
                setPhoneError("");
            }, 2000);
        } catch (error) {
            console.error("Submission error:", error);
            alert("Failed to submit request. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop - optimized for mobile */}
                    <motion.div
                        className="fixed inset-0 bg-void/60 backdrop-blur-md z-[100]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                        style={{ WebkitBackfaceVisibility: "hidden" }}
                    />

                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ pointerEvents: "none" }}
                    >
                        <motion.div
                            className="relative w-full max-w-md overflow-hidden rounded-2xl 
                                       border border-accent/20 
                                       bg-gradient-to-br from-accent/15 via-accent/5 to-ink/95
                                       backdrop-blur-2xl shadow-2xl shadow-accent/20
                                       max-h-[85vh] overflow-y-auto"
                            initial={{ scale: 0.95, y: 10, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.95, y: 10, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ pointerEvents: "auto" }}
                        >
                            {/* Liquid glass shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent 
                                            opacity-50 pointer-events-none" />

                            {/* Inner content wrapper */}
                            <div className="relative p-5 sm:p-6 md:p-8">
                                {/* Header with inline close button */}
                                <div className="mb-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-lg sm:text-xl text-bone font-medium flex items-center gap-2 whitespace-nowrap">
                                            <FiPhone className="w-5 h-5 text-accent flex-shrink-0" />
                                            <span>Request a <span className="text-accent">Callback</span></span>
                                        </h3>

                                        {/* Close button - centered vertically */}
                                        <ScaleTouch className="self-center">
                                            <button
                                                onClick={onClose}
                                                className="p-2 rounded-lg flex-shrink-0
                                                       bg-white/5 border border-white/10
                                                       text-fog hover:text-accent hover:bg-accent/10 hover:border-accent/30
                                                       transition-all duration-200"
                                                aria-label="Close modal"
                                            >
                                                <FiX className="w-5 h-5" />
                                            </button>
                                        </ScaleTouch>
                                    </div>
                                    <p className="text-stone text-sm mt-1.5">
                                        Leave your details and I'll get back to you soon.
                                    </p>
                                </div>

                                {isSuccess ? (
                                    <motion.div
                                        className="text-center py-10"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                    >
                                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                                            <FiCheck className="w-8 h-8 text-accent" />
                                        </div>
                                        <p className="text-bone text-lg font-medium">Request received!</p>
                                        <p className="text-stone text-sm mt-1">I'll be in touch shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-stone text-xs uppercase tracking-wider font-medium mb-1.5 ml-1">Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 bg-ink/50 border border-ash/50 rounded-xl text-bone text-sm
                                                     placeholder:text-smoke focus:border-accent focus:bg-ink focus:outline-none transition-all duration-200"
                                                placeholder="Enter your name"
                                            />
                                        </div>

                                        {/* Phone with Country Code */}
                                        <div>
                                            <label className="block text-stone text-xs uppercase tracking-wider font-medium mb-1.5 ml-1">Phone Number</label>
                                            <div className="grid grid-cols-[auto_1fr] gap-2">
                                                {/* Custom Country Code Dropdown */}
                                                <CountryCodeDropdown
                                                    value={formData.countryCode}
                                                    onChange={(value) => setFormData({ ...formData, countryCode: value })}
                                                />
                                                {/* Phone Number Input */}
                                                <input
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={handlePhoneChange}
                                                    className={`w-full px-4 py-3 bg-ink/50 border rounded-xl text-bone text-sm placeholder:text-smoke focus:outline-none transition-all duration-200 ${phoneError ? "border-red-500/50 focus:border-red-500" : "border-ash/50 focus:border-accent focus:bg-ink"}`}
                                                    placeholder="98765 43210"
                                                />
                                            </div>
                                            {phoneError && (
                                                <p className="text-red-400 text-xs mt-1.5 ml-1">{phoneError}</p>
                                            )}
                                        </div>

                                        {/* Preferred Time */}
                                        <div>
                                            <label className="block text-stone text-xs uppercase tracking-wider font-medium mb-1.5 ml-1">Preferred Time</label>
                                            <TimeSlotDropdown
                                                value={formData.preferredTime}
                                                onChange={(value) => setFormData({ ...formData, preferredTime: value })}
                                            />
                                        </div>

                                        {/* Brief Message */}
                                        <div>
                                            <label className="block text-stone text-xs uppercase tracking-wider font-medium mb-1.5 ml-1">Message (Optional)</label>
                                            <textarea
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                rows={2}
                                                className="w-full px-4 py-3 bg-ink/50 border border-ash/50 rounded-xl text-bone text-sm
                                                     placeholder:text-smoke focus:border-accent focus:bg-ink focus:outline-none transition-all duration-200 resize-none"
                                                placeholder="Any specific context?"
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <div className="pt-4">
                                            <ScaleTouch className="w-full">
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="glass-button glass-button-primary w-full group relative overflow-hidden py-3.5"
                                                >
                                                    {/* Shine effect */}
                                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine transition-transform duration-1000" />

                                                    {isSubmitting ? (
                                                        <span className="flex items-center justify-center gap-2 relative z-10">
                                                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                            </svg>
                                                            <span>Sending...</span>
                                                        </span>
                                                    ) : (
                                                        <span className="relative z-10 font-medium">Request Callback</span>
                                                    )}
                                                </button>
                                            </ScaleTouch>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

