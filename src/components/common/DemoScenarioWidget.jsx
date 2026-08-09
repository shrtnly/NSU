import React, { useState } from 'react';
import { useParking } from '../../context/ParkingContext';
import { PlayCircle, CheckCircle2, ChevronRight, Sparkles, X, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DemoScenarioWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const { openModal, simulateEntry, recordViolation, registerVisitor, addToast } = useParking();
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: "Check Availability",
      description: "Student checks live campus parking availability.",
      actionLabel: "View Availability Page",
      action: () => {
        navigate('/availability');
        addToast('Demo Step 1', 'Student Lot A currently shows 188 available spaces.', 'info');
      }
    },
    {
      step: 2,
      title: "Make Reservation",
      description: "Student makes a parking space reservation at Student Lot A.",
      actionLabel: "Open Reservation Modal",
      action: () => {
        openModal('reservation');
      }
    },
    {
      step: 3,
      title: "Admin Confirmation",
      description: "System confirms reservation & reflects in Admin Dashboard.",
      actionLabel: "View Dashboard",
      action: () => {
        navigate('/dashboard');
        addToast('Demo Step 3', 'Admin sees reservation in live activity feed.', 'success');
      }
    },
    {
      step: 4,
      title: "Vehicle Enters Campus",
      description: "Vehicle passes gate barrier; live occupancy updates automatically.",
      actionLabel: "Simulate Gate Entry",
      action: () => {
        simulateEntry('PF-001');
      }
    },
    {
      step: 5,
      title: "Enforce Violations",
      description: "Unauthorized vehicle detected; administrator records a violation.",
      actionLabel: "Record Violation",
      action: () => {
        openModal('violation');
      }
    },
    {
      step: 6,
      title: "Visitor Registration",
      description: "Register external guest pass for Dr. Emily Carter's meeting.",
      actionLabel: "Register Visitor",
      action: () => {
        openModal('visitor');
      }
    },
    {
      step: 7,
      title: "Review Analytics",
      description: "Management reviews occupancy trends and violation analytics.",
      actionLabel: "Open Reports & Analytics",
      action: () => {
        navigate('/reports');
        addToast('Demo Complete!', 'Evaluation scenario demonstrated successfully.', 'success');
      }
    }
  ];

  const handleExecuteStep = (stepItem) => {
    stepItem.action();
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const resetDemo = () => {
    setCurrentStep(1);
    navigate('/dashboard');
    addToast('Demo Reset', 'Walkthrough reset to Step 1.', 'info');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-blue-700 to-indigo-800 text-white font-bold text-xs rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all border border-blue-400/30"
      >
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
        <span>RFP Demo Walkthrough Scenario</span>
      </button>
    );
  }

  const activeStepObj = steps[currentStep - 1];

  return (
    <div className="fixed bottom-5 left-5 z-40 w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-blue-400" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-100">Academic RFP Demo Scenario</h4>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={resetDemo}
            title="Reset Scenario"
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>Step {currentStep} of {steps.length}</span>
          <span className="text-blue-600 font-bold">{Math.round((currentStep / steps.length) * 100)}% Complete</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>

        {/* Current Step Details */}
        <div className="bg-blue-50/70 rounded-xl p-3.5 border border-blue-100">
          <h5 className="text-sm font-bold text-slate-900">{activeStepObj.title}</h5>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{activeStepObj.description}</p>

          <button
            onClick={() => handleExecuteStep(activeStepObj)}
            className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
          >
            <span>{activeStepObj.actionLabel}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Step dots */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          {steps.map(s => (
            <button
              key={s.step}
              onClick={() => setCurrentStep(s.step)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                s.step === currentStep
                  ? 'bg-blue-600 w-5'
                  : s.step < currentStep
                  ? 'bg-emerald-500'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
