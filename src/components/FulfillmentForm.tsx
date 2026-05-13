import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, MapPin, Phone, Car, ShieldCheck, Loader2, CheckCircle } from 'lucide-react';
import { FulfillmentFormData } from '../types';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import { sendFulfillmentNotification } from '../services/emailService';

export const FulfillmentForm: React.FC<{ selectedModel?: string }> = ({ selectedModel }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [manifestId, setManifestId] = useState('');
  const [formData, setFormData] = useState<FulfillmentFormData>({
    fullName: '',
    gender: '',
    dob: '',
    nationality: '',
    occupation: '',
    address: '',
    city: '',
    zipCode: '',
    airport: '',
    email: '',
    phone: '',
    selectedModel: selectedModel || 'Model 3',
    contactedByAgent: 'No',
    agentName: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    
    // Generate Manifest ID immediately
    const generatedID = "SX-" + Math.floor(100000 + Math.random() * 900000);
    setManifestId(generatedID);
    
    // Quick success transition
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);

    // Background tasks (Fire and forget with safety)
    addDoc(collection(db, "fulfillments"), {
      ...formData,
      manifestId: generatedID,
      createdAt: serverTimestamp(),
    }).then(() => console.log('Firestore write success'))
    .catch(err => console.error('Firestore background error:', err));

    sendFulfillmentNotification(formData, generatedID)
      .then(() => console.log('EmailJS dispatch success'))
      .catch(err => console.error('EmailJS background error:', err));
  };

  if (isSuccess) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 border-green-500/20"
        >
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-display font-medium mb-4">Logistics Confirmed</h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Hello <strong>{formData.fullName}</strong>, we have received your application. Your Manifest ID is <strong>{manifestId}</strong>. To proceed, you must now contact your assigned agent: <strong>{formData.agentName || 'None'}</strong>.
          </p>
          <div className="text-left bg-white/5 p-6 rounded-sm border border-white/10 mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-4 text-center">Protocol Summary</p>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Manifest ID:</span>
                <span className="font-mono text-tesla-red">{manifestId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Status:</span>
                <span className="text-green-500 font-medium">Pending Agent Contact</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="text-xs uppercase tracking-widest font-semibold text-white/40 hover:text-white transition-colors"
          >
            Return to Portal
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <section id="fulfillment" className="py-24 max-w-3xl mx-auto px-6">
      <div className="text-center mb-16">
        <p className="text-tesla-red font-mono text-sm uppercase tracking-[0.3em] mb-2 font-semibold">Gateway</p>
        <h2 className="text-4xl font-display font-medium">Fulfillment Portal</h2>
        <p className="mt-4 text-white/40 text-sm">Step {step} of 4</p>
      </div>

      <div className="glass-card p-8 md:p-12 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <motion.div 
            className="h-full bg-tesla-red" 
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-8">
                  <User className="w-5 h-5 text-tesla-red" />
                  <h3 className="text-xl font-display">Identity Verification</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label-text">Full Name</label>
                    <input required name="fullName" value={formData.fullName} onChange={handleInputChange} className="input-field" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="label-text">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleInputChange} className="input-field appearance-none">
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-text">Date of Birth</label>
                    <input type="date" required name="dob" value={formData.dob} onChange={handleInputChange} className="input-field" />
                  </div>
                  <div>
                    <label className="label-text">Nationality</label>
                    <input required name="nationality" value={formData.nationality} onChange={handleInputChange} className="input-field" placeholder="e.g. American" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label-text">Occupation</label>
                    <input required name="occupation" value={formData.occupation} onChange={handleInputChange} className="input-field" placeholder="e.g. Software Engineer" />
                  </div>
                </div>
                <div className="pt-6">
                  <button type="button" onClick={nextStep} className="tesla-button w-full">Continue to Shipping</button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-8">
                  <MapPin className="w-5 h-5 text-tesla-red" />
                  <h3 className="text-xl font-display">Shipping Logistics</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="label-text">Residential Address</label>
                    <input required name="address" value={formData.address} onChange={handleInputChange} className="input-field" />
                  </div>
                  <div>
                    <label className="label-text">City / State</label>
                    <input required name="city" value={formData.city} onChange={handleInputChange} className="input-field" />
                  </div>
                  <div>
                    <label className="label-text">Postal Code</label>
                    <input required name="zipCode" value={formData.zipCode} onChange={handleInputChange} className="input-field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label-text">Nearest Airport / Shipping Port</label>
                    <input required name="airport" value={formData.airport} onChange={handleInputChange} className="input-field" placeholder="e.g. LAX or Port of Houston" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <button type="button" onClick={prevStep} className="py-4 border border-white/10 text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Back</button>
                  <button type="button" onClick={nextStep} className="tesla-button">Contact Info</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-8">
                  <Phone className="w-5 h-5 text-tesla-red" />
                  <h3 className="text-xl font-display">Communication Channels</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="label-text">Email Address</label>
                    <input type="email" required name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="name@domain.com" />
                  </div>
                  <div>
                    <label className="label-text">Phone Number</label>
                    <input type="tel" required name="phone" value={formData.phone} onChange={handleInputChange} className="input-field" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <button type="button" onClick={prevStep} className="py-4 border border-white/10 text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Back</button>
                  <button type="button" onClick={nextStep} className="tesla-button">Final Selection</button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-8">
                  <Car className="w-5 h-5 text-tesla-red" />
                  <h3 className="text-xl font-display">Fleet & Verification</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="label-text">Selected production unit</label>
                    <select name="selectedModel" value={formData.selectedModel} onChange={handleInputChange} className="input-field appearance-none">
                      <option value="Model Y">2026 Tesla Model Y (Juniper Refresh)</option>
                      <option value="Model 3">2025 Tesla Model 3 Performance</option>
                      <option value="Model S">2026 Tesla Model S (Plaid Edition)</option>
                      <option value="Model X">2026 Tesla Model X (Plaid Edition)</option>
                      <option value="Roadster">2026 Tesla Roadster</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-text">Contacted by support agent?</label>
                    <select name="contactedByAgent" value={formData.contactedByAgent} onChange={handleInputChange} className="input-field appearance-none">
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-text">Agent Name (if any)</label>
                    <input name="agentName" value={formData.agentName} onChange={handleInputChange} className="input-field" placeholder="e.g. Agent Smith" />
                  </div>
                </div>

                <div className="bg-white/5 p-6 rounded-sm border border-white/10 flex gap-4">
                  <ShieldCheck className="w-6 h-6 text-tesla-red shrink-0" />
                  <p className="text-xs text-white/50 leading-relaxed">
                    By clicking "Claim Giveaway & Reward", I authorize SpaceX and Tesla to process my logistics and identity data through the Starlink V3 orbital network for the purpose of unit assignment.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6">
                  <button type="button" onClick={prevStep} className="py-4 border border-white/10 text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Back</button>
                  <button 
                    type="button" 
                    onClick={() => handleSubmit()}
                    disabled={isSubmitting}
                    className="tesla-button flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Claim Giveaway & Reward'
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
};
