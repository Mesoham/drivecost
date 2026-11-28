'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CarFront,
  Fuel,
  BarChart3,
  Bell,
  Cloud,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';

const TUTORIAL_SEEN_KEY = 'drivecost_tutorial_seen_v1';

interface TutorialStep {
  title: string;
  subtitle: string;
  description: string;
  tip: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const STEPS: TutorialStep[] = [
  {
    title: 'Welcome to DriveCost',
    subtitle: 'Know what your vehicle really costs',
    description:
      'DriveCost helps you track fuel refills, EV charging, servicing, insurance, PUC, tolls, and EMIs for all your cars, bikes, scooters, and fleet vehicles in one place.',
    tip: 'You can replay this guide anytime from the Tutorial button in the top bar or sidebar.',
    icon: Sparkles,
    accent: 'from-blue-600 to-indigo-600'
  },
  {
    title: '1. Add Your Vehicle',
    subtitle: 'Set up your garage in 30 seconds',
    description:
      'Go to Vehicles → Add Vehicle to enter your vehicle nickname, brand, model, and current odometer (km). Pick a custom vehicle color to adapt the app’s ambient theme.',
    tip: 'Use the Active Vehicle dropdown in the top bar to switch between a single vehicle or All Vehicles.',
    icon: CarFront,
    accent: 'from-sky-500 to-blue-600'
  },
  {
    title: '2. Log Fuel & Expenses',
    subtitle: 'Unlock verified km/l mileage',
    description:
      'Open Expenses → Add Expense to record fuel, servicing, repairs, insurance, PUC, parking, or FASTag tolls. Enter any two of Amount, Price/L, or Litres and DriveCost calculates the third.',
    tip: 'Select "Full Tank" on consecutive fuel fills to calculate your true verified mileage (km/l).',
    icon: Fuel,
    accent: 'from-emerald-500 to-teal-600'
  },
  {
    title: '3. Track Trends & Cost/km',
    subtitle: 'See your true running cost',
    description:
      'Your Dashboard automatically plots your 6-month Monthly Spend Trend, Expense Breakdown by category, and real Cost per Kilometre (₹/km) including fuel and maintenance.',
    tip: 'Visit Reports to filter by date range and export CSV or print-ready audit reports.',
    icon: BarChart3,
    accent: 'from-violet-500 to-purple-600'
  },
  {
    title: '4. Reminders & Document Vault',
    subtitle: 'Never miss Insurance or PUC dates',
    description:
      'Add Reminders by due date or odometer reading so overdue and upcoming alerts appear right on your dashboard. Store RC, Insurance, and PUC files safely in Documents.',
    tip: 'DriveCost Pro unlocks unlimited vehicles, DigiLocker sync, and audit-ready exports.',
    icon: Bell,
    accent: 'from-amber-500 to-orange-600'
  },
  {
    title: '5. Real-Time Cloud Sync',
    subtitle: 'Phone & Laptop always in sync',
    description:
      'Because you are signed in with Google, every vehicle, expense, reminder, and document syncs automatically between your phone app and laptop browser.',
    tip: 'You can also download a full JSON backup anytime from Settings.',
    icon: Cloud,
    accent: 'from-indigo-500 to-blue-600'
  }
];

export function TutorialModal() {
  const router = useRouter();
  const pathname = usePathname();
  const { isTutorialOpen, setTutorialOpen, isInitialized, settings, vehicles } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);

  // Auto-show once for first-time users on /dashboard
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isInitialized || !settings?.userAuth?.isLoggedIn) return;
    if (pathname !== '/dashboard') return;
    const seen = localStorage.getItem(TUTORIAL_SEEN_KEY);
    if (!seen) {
      localStorage.setItem(TUTORIAL_SEEN_KEY, '1');
      setStepIndex(0);
      setTutorialOpen(true);
    }
  }, [isInitialized, settings?.userAuth?.isLoggedIn, pathname, setTutorialOpen]);

  // Reset to step 0 whenever opened manually
  useEffect(() => {
    if (isTutorialOpen) {
      setStepIndex(0);
    }
  }, [isTutorialOpen]);

  if (!isTutorialOpen) return null;

  const current = STEPS[stepIndex];
  const Icon = current.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;

  const handleClose = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TUTORIAL_SEEN_KEY, '1');
    }
    setTutorialOpen(false);
  };

  const handleFinishAction = () => {
    handleClose();
    if (vehicles.length === 0) {
      router.push('/vehicles/new');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          className="apple-glass max-w-lg w-full p-6 sm:p-8 relative overflow-hidden text-white border border-white/20 shadow-2xl rounded-3xl"
          style={{ background: 'rgba(16, 20, 30, 0.96)' }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Tutorial"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Step counter pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide text-blue-300 bg-blue-500/20 border border-blue-400/30 mb-5">
            <span>TUTORIAL • STEP {stepIndex + 1} OF {STEPS.length}</span>
          </div>

          {/* Icon + Title */}
          <div className="flex items-start gap-4 mb-4">
            <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${current.accent} flex items-center justify-center shrink-0 shadow-lg`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight text-white">
                {current.title}
              </h2>
              <p className="text-xs font-semibold text-blue-300 mt-0.5">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-200 leading-relaxed mb-4">
            {current.description}
          </p>

          {/* Tip box */}
          <div className="p-3.5 rounded-2xl bg-white/8 border border-white/10 text-xs text-slate-300 leading-relaxed mb-6">
            <span className="font-bold text-emerald-400">Tip: </span>
            {current.tip}
          </div>

          {/* Progress Dots */}
          <div className="flex items-center justify-center gap-1.5 mb-6">
            {STEPS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStepIndex(idx)}
                aria-label={`Go to step ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex
                    ? 'w-6 bg-blue-500'
                    : 'w-2 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer px-2 py-1"
            >
              Skip Tutorial
            </button>

            <div className="flex items-center gap-2">
              {!isFirst && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="text-xs gap-1 border-white/20 text-white hover:bg-white/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </Button>
              )}

              {!isLast ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setStepIndex((i) => Math.min(STEPS.length - 1, i + 1))}
                  className="text-xs gap-1 bg-blue-600 hover:bg-blue-500 text-white px-4"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  onClick={handleFinishAction}
                  className="text-xs gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold px-4"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{vehicles.length === 0 ? 'Add First Vehicle' : 'Got It!'}</span>
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
