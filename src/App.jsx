import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Award,
  BarChart3,
  FileText,
  Layers,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  Flag,
  HelpCircle,
  Sliders,
  Zap,
  AlertTriangle,
  CheckSquare,
  Square,
  X,
  Sun,
  Moon,
  ArrowRight,
  Scale,
  Cpu,
  Flame,
  Wrench,
  Gauge,
  Copy,
  Check,
  GripHorizontal,
  Filter,
  Brain,
  Upload,
  Download,
  Activity
} from 'lucide-react';

// ============================================================================
// 1. TEXTBOOK MATHEMATICAL TYPESETTING ENGINE
// ============================================================================
const Frac = ({ num, den, size = 'md' }) => {
  const textSizes = {
    xs: 'text-[11px]',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  return (
    <span
      className={`inline-flex flex-col items-center align-middle mx-1 leading-none select-text ${textSizes[size] || textSizes.md}`}
      style={{ verticalAlign: 'middle' }}
    >
      <span className="px-1 pb-[2px] border-b border-current text-center">{num}</span>
      <span className="px-1 pt-[2px] text-center">{den}</span>
    </span>
  );
};

const Sqrt = ({ children }) => (
  <span className="inline-flex items-baseline mx-0.5">
    <span className="font-serif text-[1.08em] leading-none mr-[1px]">√</span>
    <span className="border-t border-current px-0.5 pt-[1px]">{children}</span>
  </span>
);

const Var = ({ sym, sub, sup }) => (
  <span className="inline-flex items-baseline font-serif">
    <span className="italic">{sym}</span>
    {sub && <sub className="text-[0.72em] leading-none not-italic ml-[1px]">{sub}</sub>}
    {sup && <sup className="text-[0.72em] leading-none not-italic ml-[1px]">{sup}</sup>}
  </span>
);

const MathText = ({ text }) => {
  if (!text || typeof text !== 'string') return text || null;
  const tokenRegex = /([A-Za-zα-ωΑ-ΩΔΣΠΩμρστθηφωλγ]+_[A-Za-z0-9,α-ω]+|[A-Za-z0-9α-ωΑ-ΩΔ)\]]+\^\([^)]+\)|[A-Za-z0-9α-ωΑ-ΩΔ)\]]+\^[−\-+]?[A-Za-z0-9]+)/g;
  const parts = text.split(tokenRegex);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.includes('_')) {
          const [base, sub] = part.split('_');
          return (
            <span key={idx} className="inline-flex items-baseline">
              <span className="font-serif italic">{base}</span>
              <sub className="text-[0.73em] leading-none ml-[1px]">{sub}</sub>
            </span>
          );
        }
        if (part.includes('^')) {
          const caretIdx = part.indexOf('^');
          const base = part.slice(0, caretIdx);
          let exp = part.slice(caretIdx + 1);
          if (exp.startsWith('(') && exp.endsWith(')')) {
            exp = exp.slice(1, -1);
          }
          return (
            <span key={idx} className="inline-flex items-baseline">
              <span>{base}</span>
              <sup className="text-[0.73em] leading-none ml-[1px]">{exp}</sup>
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

// ============================================================================
// 2. EXAM PROFILES & COMPETITIVE BENCHMARKS
// ============================================================================
const EXAM_PROFILES = {
  GATE_ME: {
    id: 'GATE_ME',
    shortName: 'GATE ME',
    fullName: 'Graduate Aptitude Test in Engineering — Mechanical Engineering',
    authority: 'IITs / IISc (Conducting Institute Rotation)',
    lastUpdated: 'GATE 2025/2026 Official Pattern',
    mode: 'Computer Based Test (CBT) • 3 Hours (180 Mins)',
    totalMarks: 100,
    totalQuestions: 65,
    calculatorPolicy: 'Built-in Virtual Scientific Calculator Only (No physical calc)',
    questionTypes: 'MCQ (1M/2M), MSQ (1M/2M - No Neg), NAT (1M/2M - No Neg)',
    negativeMarking: '1/3rd for 1-Mark MCQ; 2/3rd for 2-Mark MCQ; Zero for MSQ & NAT',
    accentColor: 'emerald',
    badgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    weightage: [
      { label: 'General Aptitude (GA)', pct: 15, marks: '15 Marks', color: 'bg-sky-500' },
      { label: 'Engineering Mathematics', pct: 13, marks: '13 Marks', color: 'bg-indigo-500' },
      { label: 'Fluid Mechanics & Thermal Sciences', pct: 28, marks: '~28 Marks', color: 'bg-emerald-500' },
      { label: 'Applied Mechanics & Machine Design', pct: 24, marks: '~24 Marks', color: 'bg-amber-500' },
      { label: 'Materials, Manufacturing & Industrial', pct: 20, marks: '~20 Marks', color: 'bg-rose-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: '28.5 – 32.0', topPSU: '68.0 – 75.0+', iitMTech: '58.0 – 65.0' },
      { category: 'OBC-NCL / EWS', qualify: '25.6 – 28.8', topPSU: '63.0 – 70.0+', iitMTech: '52.0 – 59.0' },
      { category: 'SC / ST / PwD', qualify: '19.0 – 21.3', topPSU: '50.0 – 58.0+', iitMTech: '40.0 – 48.0' }
    ],
    strategyTip: 'Master NAT accuracy (zero negative marking) and secure 24+ out of 28 combined in GA + Engineering Mathematics.'
  },
  GATE_AE: {
    id: 'GATE_AE',
    shortName: 'GATE AE',
    fullName: 'Graduate Aptitude Test in Engineering — Aerospace Engineering',
    authority: 'IITs / IISc',
    lastUpdated: 'GATE 2025/2026 Official Pattern',
    mode: 'CBT • 3 Hours (180 Mins)',
    totalMarks: 100,
    totalQuestions: 65,
    calculatorPolicy: 'Built-in Virtual Scientific Calculator Only',
    questionTypes: 'MCQ, MSQ, NAT',
    negativeMarking: '1/3rd for 1-Mark MCQ; 2/3rd for 2-Mark MCQ',
    accentColor: 'cyan',
    badgeBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    weightage: [
      { label: 'General Aptitude (GA)', pct: 15, marks: '15 Marks', color: 'bg-sky-500' },
      { label: 'Engineering Mathematics', pct: 15, marks: '15 Marks', color: 'bg-indigo-500' },
      { label: 'Aerodynamics & Gas Dynamics', pct: 24, marks: '~24 Marks', color: 'bg-cyan-500' },
      { label: 'Aerospace Propulsion', pct: 20, marks: '~20 Marks', color: 'bg-emerald-500' },
      { label: 'Flight Mechanics & Aerospace Structures', pct: 26, marks: '~26 Marks', color: 'bg-amber-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: '26.5 – 30.0', topPSU: '58.0 – 65.0+', iitMTech: '48.0 – 56.0' },
      { category: 'OBC-NCL / EWS', qualify: '23.8 – 27.0', topPSU: '53.0 – 60.0+', iitMTech: '43.0 – 50.0' },
      { category: 'SC / ST / PwD', qualify: '17.6 – 20.0', topPSU: '42.0 – 49.0+', iitMTech: '34.0 – 41.0' }
    ],
    strategyTip: 'Over 55% of GATE ME prep (Fluid Mechanics, Compressible Flow, Thermodynamics, Vibrations, SOM, Math) directly overlaps with GATE AE.'
  },
  ESE_IES: {
    id: 'ESE_IES',
    shortName: 'ESE / IES',
    fullName: 'UPSC Engineering Services Examination (Mechanical)',
    authority: 'Union Public Service Commission (UPSC)',
    lastUpdated: 'UPSC ESE Prelims + Mains Cycle',
    mode: 'Prelims (Offline OMR: Paper I 200M + Paper II 300M) + Mains (600M)',
    totalMarks: 500,
    totalQuestions: 250,
    calculatorPolicy: 'NO Calculator in Prelims; Non-Programmable Scientific Calc in Mains',
    questionTypes: 'Objective MCQ (Prelims) + Conventional Descriptive (Mains)',
    negativeMarking: '1/3rd negative marking per wrong MCQ in Prelims',
    accentColor: 'amber',
    badgeBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    weightage: [
      { label: 'Paper I: GS & Engineering Aptitude', pct: 40, marks: '200 Marks', color: 'bg-amber-500' },
      { label: 'Thermal & Fluid Sciences', pct: 22, marks: '~110 Marks', color: 'bg-emerald-500' },
      { label: 'Design, SOM & Theory of Machines', pct: 18, marks: '~90 Marks', color: 'bg-sky-500' },
      { label: 'Manufacturing, Materials & IE', pct: 14, marks: '~70 Marks', color: 'bg-rose-500' },
      { label: 'Mechatronics, Robotics & Renewable Energy', pct: 6, marks: '~30 Marks', color: 'bg-purple-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: '215 – 245 / 500', topPSU: 'Final: 660+ / 1300', iitMTech: 'IRMS / CPWD / CWC' },
      { category: 'OBC-NCL / EWS', qualify: '195 – 225 / 500', topPSU: 'Final: 625+ / 1300', iitMTech: 'Group-A Gazetted' },
      { category: 'SC / ST', qualify: '160 – 185 / 500', topPSU: 'Final: 565+ / 1300', iitMTech: 'Group-A Gazetted' }
    ],
    strategyTip: 'Focus on mental calculation speed, statement-reason questions, and ESE-exclusive modules (Mechatronics, Robotics, Renewable Energy).'
  },
  ISRO_DRDO: {
    id: 'ISRO_DRDO',
    shortName: 'ISRO / DRDO',
    fullName: 'ISRO Scientist/Engineer ‘SC’ & DRDO Scientist ‘B’',
    authority: 'ISRO ICRB / DRDO RAC',
    lastUpdated: 'ICRB & RAC Latest Pattern',
    mode: 'Written / CBT Exam + Technical Interview',
    totalMarks: 100,
    totalQuestions: 80,
    calculatorPolicy: 'Usually NO Calculator in ISRO Written Exam (High-speed approximations needed)',
    questionTypes: 'Single-Choice Objective MCQs',
    negativeMarking: '1/3rd negative marking in ISRO ICRB',
    accentColor: 'purple',
    badgeBg: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    weightage: [
      { label: 'Thermodynamics, Heat Transfer & RAC', pct: 30, marks: '~30%', color: 'bg-emerald-500' },
      { label: 'Fluid Mechanics & Compressible Flow', pct: 25, marks: '~25%', color: 'bg-cyan-500' },
      { label: 'SOM, Vibrations & Machine Design', pct: 25, marks: '~25%', color: 'bg-amber-500' },
      { label: 'Engineering Mathematics & Manufacturing', pct: 20, marks: '~20%', color: 'bg-indigo-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: '58% – 66%', topPSU: 'Interview 1:5 Ratio', iitMTech: 'Scientist SC (Level 10)' },
      { category: 'OBC / EWS', qualify: '54% – 62%', topPSU: 'Interview 1:5 Ratio', iitMTech: 'Scientist SC (Level 10)' },
      { category: 'SC / ST', qualify: '46% – 54%', topPSU: 'Interview 1:5 Ratio', iitMTech: 'Scientist SC (Level 10)' }
    ],
    strategyTip: 'Practice solving 1-mark conceptual GATE numericals without a calculator in under 75 seconds per question.'
  },
  SSC_RRB_JE: {
    id: 'SSC_RRB_JE',
    shortName: 'SSC / RRB JE',
    fullName: 'SSC Junior Engineer & RRB Junior Engineer (Mechanical)',
    authority: 'Staff Selection Commission / Railway Recruitment Board',
    lastUpdated: 'SSC JE Paper 1+2 CBT & RRB JE CBT-2',
    mode: 'CBT Tier-I + CBT Tier-II (Objective)',
    totalMarks: 300,
    totalQuestions: 100,
    calculatorPolicy: 'Virtual Calculator Allowed in SSC JE Paper-II CBT',
    questionTypes: 'Objective MCQs (3 Marks each in SSC JE Paper-II)',
    negativeMarking: '1/3rd negative marking in SSC JE Paper-II & RRB JE',
    accentColor: 'sky',
    badgeBg: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    weightage: [
      { label: 'Thermodynamics, IC Engines & Boilers', pct: 32, marks: '~32%', color: 'bg-emerald-500' },
      { label: 'Fluid Mechanics & Hydraulic Machines', pct: 26, marks: '~26%', color: 'bg-sky-500' },
      { label: 'Strength of Materials & Theory of Machines', pct: 22, marks: '~22%', color: 'bg-amber-500' },
      { label: 'Production, Welding, Casting & Metrology', pct: 20, marks: '~20%', color: 'bg-rose-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: '310 – 335 / 500', topPSU: 'CPWD / MES / Railways', iitMTech: 'Group-B Non-Gazetted' },
      { category: 'OBC / EWS', qualify: '295 – 320 / 500', topPSU: 'CPWD / MES / Railways', iitMTech: 'Group-B Non-Gazetted' },
      { category: 'SC / ST', qualify: '255 – 285 / 500', topPSU: 'CPWD / MES / Railways', iitMTech: 'Group-B Non-Gazetted' }
    ],
    strategyTip: 'Prioritize standard textbook facts, steam boilers, turbines, hydraulic pumps, and workshop technology.'
  },
  PSU_EXAMS: {
    id: 'PSU_EXAMS',
    shortName: 'PSU Exams',
    fullName: 'Maharatna & Navratna PSUs (IOCL, NTPC, BHEL, BEL, BARC, HPCL)',
    authority: 'BARC OCES / BEL / HPCL / BHEL / GATE Recruitment',
    lastUpdated: 'BARC OCES & PSU CBT Pattern',
    mode: 'GATE Score Shortlisting OR Independent CBT (e.g. BARC OCES, HPCL, BHEL)',
    totalMarks: 300,
    totalQuestions: 100,
    calculatorPolicy: 'Virtual Calculator in BARC OCES; Usually No Calc in HPCL/BHEL',
    questionTypes: 'Objective MCQs (Technical + Quantitative/Reasoning/English)',
    negativeMarking: '1/3rd in BARC OCES; Zero negative in HPCL/BEL',
    accentColor: 'rose',
    badgeBg: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    weightage: [
      { label: 'Core Mechanical (Thermal, Fluids, Design, Mfg)', pct: 75, marks: '75–100%', color: 'bg-emerald-500' },
      { label: 'Quantitative Aptitude & Data Interpretation', pct: 10, marks: '0–10%', color: 'bg-sky-500' },
      { label: 'Logical Reasoning & Verbal Ability', pct: 10, marks: '0–10%', color: 'bg-indigo-500' },
      { label: 'General Awareness / Engineering Ethics', pct: 5, marks: '0–5%', color: 'bg-amber-500' }
    ],
    cutoffs: [
      { category: 'General (UR)', qualify: 'BARC: ~165/300', topPSU: 'GATE AIR < 450', iitMTech: 'CTC ₹14–21 LPA' },
      { category: 'OBC / EWS', qualify: 'BARC: ~150/300', topPSU: 'GATE AIR < 900', iitMTech: 'CTC ₹14–21 LPA' },
      { category: 'SC / ST', qualify: 'BARC: ~125/300', topPSU: 'GATE AIR < 2800', iitMTech: 'CTC ₹14–21 LPA' }
    ],
    strategyTip: 'BARC OCES features 100 GATE-level questions in 120 minutes—speed and formula recall are decisive.'
  }
};

// ============================================================================
// 3. SYLLABUS DATA & MICRO-LESSONS (30+ HIGH-YIELD TOPICS)
// ============================================================================
const GATE_SYLLABUS = [
  {
    sectionId: 'SEC_1',
    sectionTitle: 'Section 1: Engineering Mathematics & General Aptitude',
    weightage: '28 Marks (15 GA + 13 Math)',
    subjects: [
      {
        id: 'MA',
        name: 'Engineering Mathematics',
        marksRange: '13 Marks',
        highYield: true,
        topics: [
          { id: 'MA-1', title: 'Linear Algebra: Matrix algebra, systems of linear equations, eigenvalues and eigenvectors', highYield: true },
          { id: 'MA-2', title: 'Calculus: Functions of single variable, limit, continuity, differentiability, mean value theorems, partial derivatives, maxima/minima, Fourier series, vector calculus (gradient, divergence, curl, Gauss/Stokes/Green theorems)', highYield: true },
          { id: 'MA-3', title: 'Differential Equations: First order equations (linear and nonlinear), higher order linear ODEs with constant coefficients, Cauchy’s and Euler’s equations, Laplace transforms, PDEs (heat, wave, Laplace)', highYield: true },
          { id: 'MA-4', title: 'Complex Variables: Analytic functions, Cauchy-Riemann equations, Cauchy’s integral theorem and formula, Taylor and Laurent series', highYield: false },
          { id: 'MA-5', title: 'Probability and Statistics: Conditional probability, mean, median, mode, standard deviation, random variables, Binomial, Poisson, Normal distributions', highYield: true },
          { id: 'MA-6', title: 'Numerical Methods: Linear/nonlinear algebraic equations (Newton-Raphson), trapezoidal and Simpson’s rules, Euler and Runge-Kutta methods', highYield: true }
        ]
      }
    ]
  },
  {
    sectionId: 'SEC_2',
    sectionTitle: 'Section 2: Applied Mechanics and Design',
    weightage: '~24 Marks',
    subjects: [
      {
        id: 'EM',
        name: 'Engineering Mechanics',
        marksRange: '3–4 Marks',
        highYield: false,
        topics: [
          { id: 'EM-1', title: 'Free-body diagrams and equilibrium; friction and its applications (rolling friction, belt-pulley, brakes, clutches, screw jack)', highYield: true },
          { id: 'EM-2', title: 'Trusses and frames; virtual work; kinematics and dynamics of rigid bodies in plane motion; impulse and momentum; Lagrange’s equations', highYield: true }
        ]
      },
      {
        id: 'SM',
        name: 'Mechanics of Materials (SOM)',
        marksRange: '7–9 Marks',
        highYield: true,
        topics: [
          { id: 'SM-1', title: 'Stress and strain, elastic constants, Poisson’s ratio; Mohr’s circle for plane stress and plane strain; thin cylinders', highYield: true },
          { id: 'SM-2', title: 'Shear force and bending moment diagrams; bending and shear stresses; deflection of beams (Macaulay, moment-area, Castigliano’s theorem)', highYield: true },
          { id: 'SM-3', title: 'Torsion of circular shafts; Euler’s theory of columns; energy methods; thermal stresses; strain gauges and rosettes', highYield: true }
        ]
      },
      {
        id: 'TM',
        name: 'Theory of Machines',
        marksRange: '6–7 Marks',
        highYield: true,
        topics: [
          { id: 'TM-1', title: 'Displacement, velocity and acceleration analysis of plane mechanisms; dynamic analysis of linkages; cams; gears and gear trains', highYield: true },
          { id: 'TM-2', title: 'Flywheels and governors; balancing of reciprocating and rotating masses; gyroscope', highYield: true }
        ]
      },
      {
        id: 'VB',
        name: 'Vibrations',
        marksRange: '2–3 Marks',
        highYield: true,
        topics: [
          { id: 'VB-1', title: 'Free and forced vibration of single degree of freedom systems, effect of damping; vibration isolation; resonance; critical speeds of shafts', highYield: true }
        ]
      },
      {
        id: 'MD',
        name: 'Machine Design',
        marksRange: '4–5 Marks',
        highYield: true,
        topics: [
          { id: 'MD-1', title: 'Design for static and dynamic loading; failure theories; fatigue strength and the S-N diagram (Goodman, Soderberg)', highYield: true },
          { id: 'MD-2', title: 'Principles of the design of machine elements: bolted, riveted and welded joints; shafts, gears, rolling and sliding contact bearings, brakes and clutches, springs', highYield: true }
        ]
      }
    ]
  },
  {
    sectionId: 'SEC_3',
    sectionTitle: 'Section 3: Fluid Mechanics and Thermal Sciences',
    weightage: '~28 Marks',
    subjects: [
      {
        id: 'FM',
        name: 'Fluid Mechanics',
        marksRange: '8–10 Marks',
        highYield: true,
        topics: [
          { id: 'FM-1', title: 'Fluid properties; fluid statics, forces on submerged bodies, stability of floating bodies; control-volume analysis of mass, momentum and energy', highYield: true },
          { id: 'FM-2', title: 'Fluid acceleration; differential equations of continuity and momentum; Bernoulli’s equation; dimensional analysis; viscous flow of incompressible fluids, boundary layer, elementary turbulent flow, flow through pipes, head losses in pipes, bends and fittings', highYield: true },
          { id: 'FM-3', title: 'Basics of compressible fluid flow (isentropic flow, Mach number, normal shock); turbomachinery: impulse and reaction principles, velocity diagrams, Pelton-wheel, Francis and Kaplan turbines, centrifugal pumps', highYield: true }
        ]
      },
      {
        id: 'HT',
        name: 'Heat Transfer',
        marksRange: '6–7 Marks',
        highYield: true,
        topics: [
          { id: 'HT-1', title: 'Modes of heat transfer; 1D heat conduction, resistance concept and electrical analogy, heat transfer through fins; unsteady heat conduction, lumped parameter system, Heisler’s charts', highYield: true },
          { id: 'HT-2', title: 'Thermal boundary layer, dimensionless parameters in free and forced convective heat transfer, heat transfer correlations for flow over flat plates and through pipes; effect of turbulence; heat exchanger performance, LMTD and NTU methods', highYield: true },
          { id: 'HT-3', title: 'Radiative heat transfer: Stefan-Boltzmann law, Wien’s displacement law, black and grey surfaces, view factors, radiation network analysis', highYield: true }
        ]
      },
      {
        id: 'TH',
        name: 'Thermodynamics & Applications',
        marksRange: '10–12 Marks',
        highYield: true,
        topics: [
          { id: 'TH-1', title: 'Thermodynamic systems and processes; properties of pure substances, behavior of ideal and real gases; zeroth and first laws of thermodynamics, calculation of work and heat in various processes', highYield: true },
          { id: 'TH-2', title: 'Second law of thermodynamics; thermodynamic property charts and tables, availability and irreversibility; thermodynamic relations (Maxwell relations, Clausius-Clapeyron)', highYield: true },
          { id: 'TH-3', title: 'Power Engineering: Air and gas compressors; vapour and gas power cycles (Rankine, Brayton), concepts of regeneration and reheat. I.C. Engines: Air-standard Otto, Diesel and dual cycles', highYield: true },
          { id: 'TH-4', title: 'Refrigeration and air-conditioning: Vapour and gas refrigeration and heat pump cycles; properties of moist air, psychrometric chart, basic psychrometric processes', highYield: true }
        ]
      }
    ]
  },
  {
    sectionId: 'SEC_4',
    sectionTitle: 'Section 4: Materials, Manufacturing and Industrial Engineering',
    weightage: '~20 Marks',
    subjects: [
      {
        id: 'MT',
        name: 'Engineering Materials',
        marksRange: '2–3 Marks',
        highYield: false,
        topics: [
          { id: 'MT-1', title: 'Structure and properties of engineering materials, phase diagrams (Iron-Carbon), heat treatment, stress-strain diagrams for engineering materials', highYield: true }
        ]
      },
      {
        id: 'MF',
        name: 'Casting, Forming and Joining Processes',
        marksRange: '5–6 Marks',
        highYield: true,
        topics: [
          { id: 'MF-1', title: 'Different types of castings, design of patterns, moulds and cores; solidification and cooling; riser and gating design', highYield: true },
          { id: 'MF-2', title: 'Plastic deformation and yield criteria; fundamentals of hot and cold working processes; load estimation for bulk (forging, rolling, extrusion, drawing) and sheet (shearing, deep drawing, bending) metal forming processes; principles of powder metallurgy', highYield: true },
          { id: 'MF-3', title: 'Principles of welding, brazing, soldering and adhesive bonding', highYield: true }
        ]
      },
      {
        id: 'MC',
        name: 'Machining and Machine Tool Operations',
        marksRange: '5–6 Marks',
        highYield: true,
        topics: [
          { id: 'MC-1', title: 'Mechanics of machining (Merchant’s circle); basic machine tools; single and multi-point cutting tools, tool geometry and materials, tool life and wear; economics of machining; principles of non-traditional machining processes (EDM, ECM, USM, LBM)', highYield: true },
          { id: 'MC-2', title: 'Principles of work holding, jigs and fixtures; abrasive machining processes; NC/CNC machines and CNC programming (G-codes, M-codes)', highYield: false },
          { id: 'MC-3', title: 'Metrology and Inspection: Limits, fits and tolerances; linear and angular measurements; comparators; interferometry; form and finish measurement; alignment and testing methods; tolerance analysis in manufacturing and assembly', highYield: true }
        ]
      },
      {
        id: 'IE',
        name: 'Industrial Engineering & Operations Research',
        marksRange: '5–7 Marks',
        highYield: true,
        topics: [
          { id: 'IE-1', title: 'Production Planning and Control: Forecasting models, aggregate production planning, scheduling, materials requirement planning (MRP); lean manufacturing', highYield: true },
          { id: 'IE-2', title: 'Inventory Control: Deterministic models (EOQ, EPQ); safety stock inventory control systems', highYield: true },
          { id: 'IE-3', title: 'Operations Research: Linear programming, simplex method, transportation, assignment, network flow models (CPM/PERT), simple queuing models (M/M/1)', highYield: true }
        ]
      }
    ]
  }
];

const TOPIC_MICRO_LESSONS = {
  'MA-1': {
    assumptions: 'For an n×n matrix A, det(A) equals the product of its n eigenvalues, and Trace(A) equals the sum of its eigenvalues.',
    trap: 'Eigenvalues of a real symmetric matrix are always real, and eigenvectors corresponding to distinct eigenvalues are mutually orthogonal.',
    equations: [
      { label: 'Characteristic Equation', math: <>det(<Var sym="A" /> − <Var sym="λ" /><Var sym="I" />) = 0</> },
      { label: 'Trace & Determinant', math: <>∑<Var sym="λ" sub="i" /> = tr(<Var sym="A" />), &nbsp; ∏<Var sym="λ" sub="i" /> = det(<Var sym="A" />)</> }
    ],
    quickCheck: 'If eigenvalues of A are 2, −3, 5, then det(A²) = [2 × (−3) × 5]² = 900.'
  },
  'MA-2': {
    assumptions: 'Gauss divergence theorem converts a closed surface flux integral into a volume integral of divergence.',
    trap: 'For any conservative vector field F = ∇φ, the curl ∇ × F = 0 everywhere and line integrals are path-independent.',
    equations: [
      { label: 'Directional Derivative', math: <><Var sym="D" sub="u" /><Var sym="φ" /> = ∇<Var sym="φ" /> · <Var sym="u" /> = ∇<Var sym="φ" /> · <Frac num={<Var sym="v" />} den={<>|<Var sym="v" />|</>} size="sm" /></> }
    ],
    quickCheck: 'If F = (2x + y)i + (x + 3y)j, ∂F_y/∂x − ∂F_x/∂y = 1 − 1 = 0 ⇒ F is conservative.'
  },
  'MA-3': {
    assumptions: 'For a 2nd-order homogeneous ODE with constant coefficients, auxiliary roots determine complementary solution.',
    trap: 'When roots are repeated (m₁ = m₂ = m), multiply the second solution by x: y_c = (C₁ + C₂x)e^(mx).',
    equations: [
      { label: 'Integrating Factor', math: <>IF = <Var sym="e" sup={<>∫<Var sym="P" />(<Var sym="x" />)d<Var sym="x" /></>} /></> }
    ],
    quickCheck: 'For dy/dx + (2/x)y = x², IF = e^(2 ln x) = x².'
  },
  'MA-5': {
    assumptions: 'Normal distribution N(μ, σ²) is symmetric about μ: 68.27% within ±1σ, 95.45% within ±2σ.',
    trap: 'Poisson distribution approximates Binomial when n is large and p is small, with mean = variance = λ = np.',
    equations: [
      { label: 'Standard Normal Z', math: <><Var sym="Z" /> = <Frac num={<><Var sym="X" /> − <Var sym="μ" /></>} den={<Var sym="σ" />} size="sm" /></> },
      { label: 'Poisson PMF', math: <><Var sym="P" />(<Var sym="X" /> = <Var sym="k" />) = <Frac num={<><Var sym="e" sup="−λ" /><Var sym="λ" sup="k" /></>} den={<><Var sym="k" />!</>} size="sm" /></> }
    ],
    quickCheck: 'If two independent sensors each have reliability 0.9, P(at least one works) = 1 − (0.1)² = 0.99.'
  },
  'MA-6': {
    assumptions: 'Newton-Raphson converges quadratically near a simple root; Simpson’s 1/3 rule requires an even number of subintervals.',
    trap: 'Simpson’s 1/3 rule gives the exact integral for polynomials up to degree 3 (cubics), not just quadratics.',
    equations: [
      { label: 'Newton-Raphson', math: <><Var sym="x" sub="n+1" /> = <Var sym="x" sub="n" /> − <Frac num={<><Var sym="f" />(<Var sym="x" sub="n" />)</>} den={<><Var sym="f" sup="′" />(<Var sym="x" sub="n" />)</>} size="sm" /></> },
      { label: 'Simpson 1/3 Rule', math: <><Var sym="I" /> = <Frac num={<Var sym="h" />} den="3" size="sm" />[<Var sym="y" sub="0" /> + <Var sym="y" sub="n" /> + 4∑<Var sym="y" sub="odd" /> + 2∑<Var sym="y" sub="even" />]</> }
    ],
    quickCheck: 'Integrating 3x² + 2 from 0 to 2 with h = 1 via Simpson 1/3 gives exact value 12.'
  },
  'EM-1': {
    assumptions: 'Static friction f_s ≤ μ_s N is self-adjusting and only reaches μ_s N at impending motion.',
    trap: 'Do not blindly plug f = μ_s N! Always compare applied driving force against f_max first.',
    equations: [
      { label: 'Belt Friction Ratio', math: <><Frac num={<Var sym="T" sub="1" />} den={<Var sym="T" sub="2" />} size="sm" /> = <Var sym="e" sup="μθ" /></> }
    ],
    quickCheck: 'If f_max = 200 N and applied horizontal push is 160 N, actual friction = 160 N (block stays at rest).'
  },
  'EM-2': {
    assumptions: 'In pure rolling without slipping, v_cm = ωR and friction does zero mechanical work.',
    trap: 'Include both translational (½mv²) and rotational (½I_cm ω²) kinetic energy for rolling bodies.',
    equations: [
      { label: 'Rolling Kinetic Energy', math: <><Var sym="KE" /> = <Frac num="1" den="2" size="sm" /><Var sym="m" /><Var sym="v" sup="2" />(1 + <Frac num={<Var sym="k" sup="2" />} den={<Var sym="R" sup="2" />} size="sm" />)</> }
    ],
    quickCheck: 'For a solid disc (k²/R² = 0.5), KE_total = 0.75 m v².'
  },
  'SM-1': {
    assumptions: 'Plane stress (σ_z = 0) does NOT imply plane strain (ε_z = −(ν/E)(σ_x + σ_y) ≠ 0).',
    trap: 'In Mohr’s circle, physical angles θ double to 2θ on the circle; always check out-of-plane τ_max = max(|τ_in-plane|, |σ₁|/2, |σ₂|/2).',
    equations: [
      { label: 'Principal Stresses', math: <><Var sym="σ" sub="1,2" /> = <Frac num={<><Var sym="σ" sub="x" /> + <Var sym="σ" sub="y" /></>} den="2" size="sm" /> ± <Sqrt><span className="inline-flex items-center">(<Frac num={<><Var sym="σ" sub="x" /> − <Var sym="σ" sub="y" /></>} den="2" size="sm" />)</span><sup>2</sup> + <Var sym="τ" sub="xy" sup="2" /></Sqrt></> },
      { label: 'Thin Cylinder Hoop Stress', math: <><Var sym="σ" sub="h" /> = <Frac num={<><Var sym="p" /><Var sym="d" /></>} den={<>2<Var sym="t" /></>} size="sm" /> = 2<Var sym="σ" sub="l" /></> }
    ],
    quickCheck: 'Under pure shear (σ_x = σ_y = 0, τ_xy = 50 MPa), σ₁ = +50 MPa and σ₂ = −50 MPa.'
  },
  'SM-2': {
    assumptions: 'Euler-Bernoulli beam theory neglects transverse shear deformation; plane sections remain plane.',
    trap: 'For a cantilever of length L with tip point load P, δ_max = PL³/(3EI); with UDL w, δ_max = wL⁴/(8EI).',
    equations: [
      { label: 'Flexure Formula', math: <><Frac num={<Var sym="M" />} den={<Var sym="I" />} size="sm" /> = <Frac num={<Var sym="σ" />} den={<Var sym="y" />} size="sm" /> = <Frac num={<Var sym="E" />} den={<Var sym="R" />} size="sm" /></> },
      { label: 'Max Rectangular Shear', math: <><Var sym="τ" sub="max" /> = <Frac num="3" den="2" size="sm" /><Var sym="τ" sub="avg" /> = <Frac num={<>3<Var sym="V" /></>} den={<>2<Var sym="b" /><Var sym="h" /></>} size="sm" /></> }
    ],
    quickCheck: 'Doubling beam depth h increases moment of inertia I = bh³/12 by 8× and reduces deflection by 8×.'
  },
  'SM-3': {
    assumptions: 'Euler buckling applies only to long slender columns where σ_cr = π²E/(L_eff/k)² < σ_yield.',
    trap: 'Effective length L_eff: Both ends pinned = L; Fixed-Free = 2L; Both ends fixed = L/2; Fixed-Pinned = L/√2.',
    equations: [
      { label: 'Euler Buckling Load', math: <><Var sym="P" sub="cr" /> = <Frac num={<><Var sym="π" sup="2" /><Var sym="E" /><Var sym="I" /></>} den={<Var sym="L" sub="eff" sup="2" />} size="sm" /></> },
      { label: 'Torsion Equation', math: <><Frac num={<Var sym="T" />} den={<Var sym="J" />} size="sm" /> = <Frac num={<Var sym="τ" />} den={<Var sym="r" />} size="sm" /> = <Frac num={<><Var sym="G" /><Var sym="θ" /></>} den={<Var sym="L" />} size="sm" /></> }
    ],
    quickCheck: 'Switching a column from both-pinned to both-fixed increases Euler buckling load by 4×.'
  },
  'TM-1': {
    assumptions: 'Gruebler’s criterion applies to planar mechanisms with 1-DOF revolute/prismatic joints.',
    trap: 'To avoid interference on involute gears, minimum pinion teeth T_min = 2A_w / [G(√(1 + (1/G)(1/G + 2)sin²φ) − 1)].',
    equations: [
      { label: 'Gruebler’s DOF', math: <><Var sym="F" /> = 3(<Var sym="n" /> − 1) − 2<Var sym="j" /> − <Var sym="h" /></> },
      { label: 'Standard Center Distance', math: <><Var sym="C" /> = <Frac num={<><Var sym="m" />(<Var sym="T" sub="p" /> + <Var sym="T" sub="g" />)</>} den="2" size="sm" /></> }
    ],
    quickCheck: 'For m = 4 mm, T_p = 20, T_g = 50, center distance C = 4 × (20 + 50)/2 = 140 mm.'
  },
  'TM-2': {
    assumptions: 'Flywheel smooths cyclic torque fluctuations within a cycle; governor regulates mean speed against load changes.',
    trap: 'ΔE = I ω² C_s uses mean angular velocity ω = 2πN/60 in rad/s, NOT rpm!',
    equations: [
      { label: 'Max Energy Fluctuation', math: <>Δ<Var sym="E" /> = <Var sym="I" /><Var sym="ω" sup="2" /><Var sym="C" sub="s" />, &nbsp; <Var sym="C" sub="s" /> = <Frac num={<><Var sym="ω" sub="max" /> − <Var sym="ω" sub="min" /></>} den={<Var sym="ω" sub="mean" />} size="sm" /></> }
    ],
    quickCheck: 'If I = 25 kg·m², ω = 20 rad/s, C_s = 0.04, then ΔE = 25 × 400 × 0.04 = 400 J.'
  },
  'VB-1': {
    assumptions: 'Underdamped system (0 < ζ < 1) oscillates at damped natural frequency ω_d = ω_n √(1 − ζ²).',
    trap: 'Transmissibility TR < 1 only when frequency ratio r = ω/ω_n > √2 (1.414). Below √2, adding damping reduces TR; above √2, lower damping gives better isolation.',
    equations: [
      { label: 'Natural Frequency & Damping', math: <><Var sym="ω" sub="n" /> = <Sqrt><Frac num={<Var sym="k" />} den={<Var sym="m" />} size="sm" /></Sqrt>, &nbsp; <Var sym="ζ" /> = <Frac num={<Var sym="c" />} den={<>2<Sqrt><><Var sym="k" /><Var sym="m" /></></Sqrt></>} size="sm" /></> },
      { label: 'Logarithmic Decrement', math: <><Var sym="δ" /> = ln(<Frac num={<Var sym="x" sub="1" />} den={<Var sym="x" sub="2" />} size="sm" />) = <Frac num={<>2<Var sym="π" /><Var sym="ζ" /></>} den={<Sqrt><>1 − <Var sym="ζ" sup="2" /></></Sqrt>} size="sm" /></> }
    ],
    quickCheck: 'If m = 4 kg, k = 400 N/m, c = 24 N·s/m, c_c = 80 N·s/m ⇒ ζ = 24/80 = 0.30.'
  },
  'MD-1': {
    assumptions: 'Maximum Distortion Energy (von Mises) theory is the most accurate yield criterion for ductile steels.',
    trap: 'Soderberg line uses yield strength S_yt (most conservative); Goodman line uses ultimate tensile strength S_ut.',
    equations: [
      { label: 'Goodman Criterion', math: <><Frac num={<Var sym="σ" sub="a" />} den={<Var sym="S" sub="e" />} size="sm" /> + <Frac num={<Var sym="σ" sub="m" />} den={<Var sym="S" sub="ut" />} size="sm" /> = <Frac num="1" den={<Var sym="N" sub="f" />} size="sm" /></> },
      { label: 'von Mises Stress (2D)', math: <><Var sym="σ" sub="v" /> = <Sqrt><><Var sym="σ" sub="1" sup="2" /> − <Var sym="σ" sub="1" /><Var sym="σ" sub="2" /> + <Var sym="σ" sub="2" sup="2" /></></Sqrt></> }
    ],
    quickCheck: 'Under pure shear τ, von Mises predicts yield at τ_y = S_yt / √3 = 0.577 S_yt.'
  },
  'MD-2': {
    assumptions: 'Rolling bearing life L_10 (90% reliability) uses load-life exponent p = 3 for ball bearings and p = 10/3 for roller bearings.',
    trap: 'If radial load P doubles on a ball bearing, L_10 life drops by 2³ = 8 times.',
    equations: [
      { label: 'Bearing L_10 Life (10⁶ rev)', math: <><Var sym="L" sub="10" /> = (<Frac num={<Var sym="C" />} den={<Var sym="P" />} size="sm" />)<sup><Var sym="p" /></sup></> }
    ],
    quickCheck: 'With C = 20 kN and P = 5 kN on a ball bearing, L_10 = (20/5)³ = 64 million revolutions.'
  },
  'FM-1': {
    assumptions: 'Hydrostatic center of pressure always lies below the centroid of a submerged inclined plane surface.',
    trap: 'A floating body is stable if Metacentric Height GM = BM − BG > 0, where BM = I_min / V_submerged.',
    equations: [
      { label: 'Center of Pressure Depth', math: <><Var sym="h" sub="cp" /> = <Var sym="h" sub="cg" /> + <Frac num={<><Var sym="I" sub="cg" /> sin<sup>2</sup><Var sym="θ" /></>} den={<><Var sym="A" /><Var sym="h" sub="cg" /></>} size="sm" /></> }
    ],
    quickCheck: 'For a vertical rectangular gate of height H with top edge at free surface, h_cp = (2/3)H.'
  },
  'FM-2': {
    assumptions: 'Darcy-Weisbach head loss applies to both laminar and turbulent pipe flow; f = 64/Re holds only for laminar pipe flow (Re < 2000).',
    trap: 'Distinguish Darcy friction factor f from Fanning friction factor f_F: f = 4 f_F.',
    equations: [
      { label: 'Darcy-Weisbach Loss', math: <><Var sym="h" sub="f" /> = <Frac num={<><Var sym="f" /><Var sym="L" /><Var sym="V" sup="2" /></>} den={<>2<Var sym="g" /><Var sym="D" /></>} size="sm" /></> },
      { label: 'Blasius Boundary Layer', math: <><Frac num={<Var sym="δ" />} den={<Var sym="x" />} size="sm" /> = <Frac num="5.0" den={<Sqrt><Var sym="Re" sub="x" /></Sqrt>} size="sm" />, &nbsp; <Var sym="C" sub="fx" /> = <Frac num="0.664" den={<Sqrt><Var sym="Re" sub="x" /></Sqrt>} size="sm" /></> }
    ],
    quickCheck: 'In fully developed laminar pipe flow, maximum centerline velocity u_max = 2 V_avg.'
  },
  'FM-3': {
    assumptions: 'Isentropic flow relations apply to ideal gases with constant specific heats (γ = 1.4 for air).',
    trap: 'Choking at a converging nozzle throat (M = 1) occurs at critical pressure ratio P*/P₀ = [2/(γ + 1)]^(γ/(γ−1)) = 0.528 for air.',
    equations: [
      { label: 'Stagnation Temperature', math: <><Frac num={<Var sym="T" sub="0" />} den={<Var sym="T" />} size="sm" /> = 1 + (<Frac num={<><Var sym="γ" /> − 1</>} den="2" size="sm" />)<Var sym="M" sup="2" /></> },
      { label: 'Pelton Bucket Speed', math: <><Var sym="u" /> = <Var sym="φ" /><Sqrt><>2<Var sym="g" /><Var sym="H" /></></Sqrt></> }
    ],
    quickCheck: 'At M = 2.0 in air (γ = 1.4), T₀/T = 1 + 0.2(4) = 1.8.'
  },
  'HT-1': {
    assumptions: 'Lumped capacitance transient analysis is valid only when Biot number Bi = hL_c/k < 0.10, where L_c = V/A_s.',
    trap: 'Adding insulation increases heat loss when r < r_crit = k/h (for cylinders) or 2k/h (for spheres).',
    equations: [
      { label: 'Critical Radius (Cyl / Sph)', math: <><Var sym="r" sub="c,cyl" /> = <Frac num={<Var sym="k" />} den={<Var sym="h" />} size="sm" />, &nbsp; <Var sym="r" sub="c,sph" /> = <Frac num={<>2<Var sym="k" /></>} den={<Var sym="h" />} size="sm" /></> },
      { label: 'Lumped Cooling Curve', math: <><Frac num={<><Var sym="T" /> − <Var sym="T" sub="∞" /></>} den={<><Var sym="T" sub="i" /> − <Var sym="T" sub="∞" /></>} size="sm" /> = <Var sym="e" sup="−Bi·Fo" /></> }
    ],
    quickCheck: 'For a sphere of radius R, characteristic length L_c = V/A_s = R/3.'
  },
  'HT-2': {
    assumptions: 'LMTD assumes constant overall heat transfer coefficient U and constant specific heats along the heat exchanger.',
    trap: 'When capacity ratio C_r = C_min/C_max = 0 (condenser or evaporator), ε = 1 − exp(−NTU) for ALL flow arrangements!',
    equations: [
      { label: 'Effectiveness (C_r = 0)', math: <><Var sym="ε" /> = 1 − <Var sym="e" sup="−NTU" />, &nbsp; <Var sym="NTU" /> = <Frac num={<><Var sym="U" /><Var sym="A" /></>} den={<Var sym="C" sub="min" />} size="sm" /></> },
      { label: 'LMTD Definition', math: <><Var sym="ΔT" sub="lm" /> = <Frac num={<><Var sym="ΔT" sub="1" /> − <Var sym="ΔT" sub="2" /></>} den={<>ln(<Var sym="ΔT" sub="1" />/<Var sym="ΔT" sub="2" />)</>} size="sm" /></> }
    ],
    quickCheck: 'If ΔT₁ = ΔT₂ in a balanced counter-flow HX (C_h = C_c), ΔT_lm = ΔT₁ = ΔT₂.'
  },
  'HT-3': {
    assumptions: 'Summation rule ∑F_ij = 1 and reciprocity A_i F_ij = A_j F_ji apply to all diffuse gray surfaces.',
    trap: 'A flat or convex surface cannot see itself: F_11 = 0. A concave surface has F_11 > 0.',
    equations: [
      { label: 'Wien’s Displacement Law', math: <><Var sym="λ" sub="max" /><Var sym="T" /> = 2898 μm·K</> },
      { label: 'Two-Surface Enclosure', math: <><Var sym="Q" sub="12" /> = <Frac num={<><Var sym="σ" />(<Var sym="T" sub="1" sup="4" /> − <Var sym="T" sub="2" sup="4" />)</>} den={<><Frac num={<>1 − <Var sym="ε" sub="1" /></>} den={<><Var sym="ε" sub="1" /><Var sym="A" sub="1" /></>} size="xs" /> + <Frac num="1" den={<><Var sym="A" sub="1" /><Var sym="F" sub="12" /></>} size="xs" /> + <Frac num={<>1 − <Var sym="ε" sub="2" /></>} den={<><Var sym="ε" sub="2" /><Var sym="A" sub="2" /></>} size="xs" /></>} size="sm" /></> }
    ],
    quickCheck: 'Inserting one radiation shield of identical emissivity ε between two parallel plates halves radiant heat transfer.'
  },
  'TH-1': {
    assumptions: 'Steady Flow Energy Equation (SFEE) applies to open control volumes with negligible time rate of stored energy change.',
    trap: 'Closed-system boundary work is ∫P dV, whereas reversible steady-flow shaft work is −∫v dP (neglecting ΔKE, ΔPE).',
    equations: [
      { label: 'First Law (Closed)', math: <>δ<Var sym="Q" /> = d<Var sym="U" /> + δ<Var sym="W" /></> },
      { label: 'Polytropic Work', math: <><Var sym="W" sub="1-2" /> = <Frac num={<><Var sym="P" sub="1" /><Var sym="V" sub="1" /> − <Var sym="P" sub="2" /><Var sym="V" sub="2" /></>} den={<><Var sym="n" /> − 1</>} size="sm" /></> }
    ],
    quickCheck: 'During steady adiabatic throttling across a valve, inlet enthalpy h₁ equals exit enthalpy h₂.'
  },
  'TH-2': {
    assumptions: 'Entropy is a point function (property), so ΔS between two equilibrium states is identical for reversible and irreversible paths.',
    trap: 'Always convert temperatures to Kelvin (T_K = T_C + 273.15) before substituting into Carnot or entropy formulas!',
    equations: [
      { label: 'Exergy Destruction', math: <><Var sym="I" /> = <Var sym="T" sub="0" /><Var sym="S" sub="gen" /></> },
      { label: 'Clausius-Clapeyron', math: <><Frac num={<>d<Var sym="P" /></>} den={<>d<Var sym="T" /></>} size="sm" /> = <Frac num={<Var sym="h" sub="fg" />} den={<><Var sym="T" /><Var sym="v" sub="fg" /></>} size="sm" /></> }
    ],
    quickCheck: 'For a Carnot heat pump and refrigerator between identical T_H and T_L, COP_HP = COP_R + 1.'
  },
  'TH-3': {
    assumptions: 'Air-standard cycles assume constant specific heats (γ = 1.4) and replace combustion with reversible heat addition.',
    trap: 'For identical compression ratio r and identical heat input, η_Otto > η_Dual > η_Diesel. For identical peak pressure & heat input, η_Diesel > η_Otto.',
    equations: [
      { label: 'Otto Efficiency', math: <><Var sym="η" sub="Otto" /> = 1 − <Frac num="1" den={<Var sym="r" sup={<><Var sym="γ" /> − 1</>} />} size="sm" /></> },
      { label: 'Brayton Max Work Ratio', math: <><Var sym="r" sub="p,opt" /> = (<Frac num={<Var sym="T" sub="max" />} den={<Var sym="T" sub="min" />} size="sm" />)<sup><Var sym="γ" />/[2(<Var sym="γ" />−1)]</sup></> }
    ],
    quickCheck: 'If Brayton T_min = 300 K and T_max = 1200 K (γ = 1.4), r_p,opt = 4^1.75 = 11.31.'
  },
  'TH-4': {
    assumptions: 'Dalton’s law of partial pressures governs moist air mixtures at total barometric pressure P.',
    trap: 'During sensible heating or cooling (above dew point), specific humidity ω remains constant while relative humidity φ changes.',
    equations: [
      { label: 'Specific Humidity ω', math: <><Var sym="ω" /> = 0.622 <Frac num={<Var sym="P" sub="v" />} den={<><Var sym="P" /> − <Var sym="P" sub="v" /></>} size="sm" /></> },
      { label: 'Moist Air Enthalpy', math: <><Var sym="h" /> = 1.005<Var sym="T" sub="db" /> + <Var sym="ω" />(2501 + 1.86<Var sym="T" sub="db" />)</> }
    ],
    quickCheck: 'At 100% relative humidity (saturated air), Dry Bulb = Wet Bulb = Dew Point Temperature.'
  },
  'MT-1': {
    assumptions: 'Lever rule applies strictly inside two-phase regions of binary equilibrium phase diagrams.',
    trap: 'Eutectoid reaction in Fe-C occurs at 727 °C and 0.76% C: Austenite (γ) → Pearlite (α + Fe₃C).',
    equations: [
      { label: 'Lever Rule Fraction', math: <><Var sym="W" sub="α" /> = <Frac num={<><Var sym="C" sub="β" /> − <Var sym="C" sub="0" /></>} den={<><Var sym="C" sub="β" /> − <Var sym="C" sub="α" /></>} size="sm" /></> }
    ],
    quickCheck: 'For 0.40% C steel at room temperature, ferrite fraction W_α = (6.67 − 0.40)/6.67 = 94.0%.'
  },
  'MF-1': {
    assumptions: 'Chvorinov’s rule assumes heat transfer is controlled by mold thermal diffusivity; riser must solidify after the casting.',
    trap: 'Use aspirating (tapered) sprues to prevent air aspiration caused by sub-atmospheric pressure in vertical liquid metal streams.',
    equations: [
      { label: 'Chvorinov’s Solidification Time', math: <><Var sym="t" sub="s" /> = <Var sym="C" />(<Frac num={<Var sym="V" />} den={<Var sym="A" />} size="sm" />)<sup>2</sup></> }
    ],
    quickCheck: 'A sphere has minimum surface area for a given volume, giving the longest solidification time.'
  },
  'MF-2': {
    assumptions: 'Volume constancy (V_i = V_f) holds during plastic deformation processes (rolling, forging, extrusion, wire drawing).',
    trap: 'In flat rolling without front/back tension, maximum possible draft Δh_max = μ² R.',
    equations: [
      { label: 'Max Draft in Rolling', math: <>Δ<Var sym="h" sub="max" /> = <Var sym="μ" sup="2" /><Var sym="R" /></> },
      { label: 'Bite Angle Relation', math: <>cos <Var sym="α" /> = 1 − <Frac num={<>Δ<Var sym="h" /></>} den={<>2<Var sym="R" /></>} size="sm" /></> }
    ],
    quickCheck: 'Doubling roll radius R doubles maximum draft capacity Δh_max = μ²R.'
  },
  'MC-1': {
    assumptions: 'Merchant’s circle assumes orthogonal cutting with a continuous chip and no built-up edge.',
    trap: 'In Taylor’s tool-life equation VT^n = C, cutting speed V must be in m/min and tool life T in minutes.',
    equations: [
      { label: 'Merchant’s Shear Angle', math: <>2<Var sym="φ" /> + <Var sym="β" /> − <Var sym="α" /> = 90°</> },
      { label: 'Taylor’s Tool Life', math: <><Var sym="V" /><Var sym="T" sup="n" /> = <Var sym="C" /></> }
    ],
    quickCheck: 'With rake angle α = 10° and friction angle β = 30°, Merchant’s relation gives φ = 35°.'
  },
  'IE-1': {
    assumptions: 'Exponential smoothing weights recent demand exponentially more than older observations.',
    trap: 'Forecast error e_t = D_t − F_t; always check whether MAD or MSE is requested.',
    equations: [
      { label: 'Exponential Smoothing', math: <><Var sym="F" sub="t+1" /> = <Var sym="F" sub="t" /> + <Var sym="α" />(<Var sym="D" sub="t" /> − <Var sym="F" sub="t" />)</> }
    ],
    quickCheck: 'If F_t = 200, D_t = 240, and α = 0.25, then F_{t+1} = 200 + 0.25(40) = 210.'
  },
  'IE-2': {
    assumptions: 'Basic EOQ assumes constant deterministic demand D, instantaneous replenishment, and zero shortages.',
    trap: 'At optimal Q*, annual ordering cost (D/Q*)C_o equals annual holding cost (Q*/2)C_h.',
    equations: [
      { label: 'Wilson EOQ Formula', math: <><Var sym="Q" sup="*" /> = <Sqrt><Frac num={<>2<Var sym="D" /><Var sym="C" sub="o" /></>} den={<Var sym="C" sub="h" />} size="sm" /></Sqrt></> }
    ],
    quickCheck: 'If annual demand D quadruples, EOQ doubles (√4 = 2).'
  },
  'IE-3': {
    assumptions: 'M/M/1 queue requires server utilization ρ = λ/μ < 1 for steady-state stability.',
    trap: 'PERT activity variance is σ² = [(t_p − t_o)/6]², and path variance sums variances ONLY along the critical path.',
    equations: [
      { label: 'M/M/1 System Length', math: <><Var sym="L" sub="s" /> = <Frac num={<Var sym="ρ" />} den={<>1 − <Var sym="ρ" /></>} size="sm" />, &nbsp; <Var sym="W" sub="s" /> = <Frac num="1" den={<><Var sym="μ" /> − <Var sym="λ" /></>} size="sm" /></> },
      { label: 'PERT Expected Time', math: <><Var sym="t" sub="e" /> = <Frac num={<><Var sym="t" sub="o" /> + 4<Var sym="t" sub="m" /> + <Var sym="t" sub="p" /></>} den="6" size="sm" /></> }
    ],
    quickCheck: 'If λ = 12/hr and μ = 15/hr, ρ = 0.80 and average customers in system L_s = 0.80/0.20 = 4.'
  }
};

// ============================================================================
// 4. FORMULA VAULT DATA
// ============================================================================
const FORMULA_VAULT = [
  {
    id: 'F-FM1',
    subject: 'Fluid Mechanics',
    topic: 'Pipe Flow & Boundary Layer',
    exams: ['GATE ME', 'GATE AE', 'ISRO / DRDO', 'SSC / RRB JE'],
    title: 'Reynolds Number, Darcy-Weisbach Loss & Blasius Boundary Layer',
    equations: [
      {
        label: 'Reynolds Number',
        math: <><Var sym="Re" /> = <Frac num={<><Var sym="ρ" /><Var sym="V" /><Var sym="D" /></>} den={<Var sym="μ" />} /></>
      },
      {
        label: 'Darcy-Weisbach Head Loss',
        math: <><Var sym="h" sub="f" /> = <Frac num={<><Var sym="f" /><Var sym="L" /><Var sym="V" sup="2" /></>} den={<>2<Var sym="g" /><Var sym="D" /></>} /></>
      },
      {
        label: 'Laminar Friction Factor',
        math: <><Var sym="f" sub="lam" /> = <Frac num="64" den={<Var sym="Re" />} /></>
      },
      {
        label: 'Blasius Boundary Layer',
        math: <><Frac num={<Var sym="δ" />} den={<Var sym="x" />} /> = <Frac num="5.0" den={<Sqrt><Var sym="Re" sub="x" /></Sqrt>} /></>
      }
    ],
    variables: [
      { sym: <Var sym="ρ" />, desc: 'Fluid density [kg/m³]' },
      { sym: <Var sym="V" />, desc: 'Mean flow velocity [m/s]' },
      { sym: <Var sym="D" />, desc: 'Pipe internal diameter [m]' },
      { sym: <Var sym="μ" />, desc: 'Dynamic viscosity [Pa·s]' },
      { sym: <Var sym="f" />, desc: 'Darcy friction factor [−]' },
      { sym: <Var sym="δ" />, desc: 'Boundary layer thickness [m]' }
    ],
    plainCopy: 'Re = (ρ·V·D)/μ | h_f = (f·L·V²)/(2·g·D) | f_lam = 64/Re | δ/x = 5.0/√(Re_x)',
    whenToUse: 'Use for internal pipe pressure drop (laminar Re < 2000; turbulent Re > 4000) and laminar flat-plate boundary layer thickness.',
    note: 'Remember Darcy friction factor f = 4 × Fanning friction factor (f_F).'
  },
  {
    id: 'F-FM2',
    subject: 'Fluid Mechanics',
    topic: 'Compressible Flow & Gas Dynamics',
    exams: ['GATE ME', 'GATE AE', 'ISRO / DRDO'],
    title: 'Isentropic Stagnation Relations & Area-Velocity Rule',
    equations: [
      {
        label: 'Stagnation Temperature Ratio',
        math: <><Frac num={<Var sym="T" sub="0" />} den={<Var sym="T" />} /> = 1 + (<Frac num={<><Var sym="γ" /> − 1</>} den="2" />)<Var sym="M" sup="2" /></>
      },
      {
        label: 'Stagnation Pressure Ratio',
        math: <><Frac num={<Var sym="P" sub="0" />} den={<Var sym="P" />} /> = (1 + (<Frac num={<><Var sym="γ" /> − 1</>} den="2" />)<Var sym="M" sup="2" />)<sup><Var sym="γ" />/(<Var sym="γ" />−1)</sup></>
      },
      {
        label: 'Hugoniot Area-Velocity Equation',
        math: <><Frac num={<>d<Var sym="A" /></>} den={<Var sym="A" />} /> = (<Var sym="M" sup="2" /> − 1)<Frac num={<>d<Var sym="V" /></>} den={<Var sym="V" />} /></>
      }
    ],
    variables: [
      { sym: <Var sym="T" sub="0" />, desc: 'Stagnation temperature [K]' },
      { sym: <Var sym="P" sub="0" />, desc: 'Stagnation pressure [Pa]' },
      { sym: <Var sym="M" />, desc: 'Local Mach number (V/a) [−]' },
      { sym: <Var sym="γ" />, desc: 'Specific heat ratio (c_p/c_v) [−]' },
      { sym: <Var sym="A" />, desc: 'Nozzle cross-section area [m²]' }
    ],
    plainCopy: 'T₀/T = 1 + [(γ−1)/2]·M² | P₀/P = [1 + ((γ−1)/2)·M²]^(γ/(γ−1)) | dA/A = (M² − 1)·(dV/V)',
    whenToUse: 'Use for converging-diverging nozzles, pitot tubes in high-speed gas streams, and choked flow checks.',
    note: 'Critical choking pressure ratio P*/P₀ = 0.528 for air (γ = 1.4).'
  },
  {
    id: 'F-TH1',
    subject: 'Thermodynamics',
    topic: 'Air-Standard Power Cycles',
    exams: ['GATE ME', 'ESE / IES', 'PSU Exams', 'SSC / RRB JE'],
    title: 'Otto, Diesel & Brayton Thermal Efficiencies',
    equations: [
      {
        label: 'Otto Cycle Efficiency',
        math: <><Var sym="η" sub="Otto" /> = 1 − <Frac num="1" den={<Var sym="r" sup={<><Var sym="γ" /> − 1</>} />} /></>
      },
      {
        label: 'Diesel Cycle Efficiency',
        math: <><Var sym="η" sub="Diesel" /> = 1 − <Frac num="1" den={<Var sym="r" sup={<><Var sym="γ" /> − 1</>} />} />[<Frac num={<><Var sym="r" sub="c" sup={<Var sym="γ" />} /> − 1</>} den={<><Var sym="γ" />(<Var sym="r" sub="c" /> − 1)</>} />]</>
      },
      {
        label: 'Brayton Cycle Efficiency',
        math: <><Var sym="η" sub="Brayton" /> = 1 − <Frac num="1" den={<Var sym="r" sub="p" sup={<>(<Var sym="γ" />−1)/<Var sym="γ" /></>} />} /></>
      }
    ],
    variables: [
      { sym: <Var sym="r" />, desc: 'Compression ratio (V₁/V₂) [−]' },
      { sym: <Var sym="r" sub="c" />, desc: 'Cut-off ratio (V₃/V₂) [−]' },
      { sym: <Var sym="r" sub="p" />, desc: 'Pressure ratio (P₂/P₁) [−]' },
      { sym: <Var sym="γ" />, desc: 'Adiabatic index (1.4 for air) [−]' }
    ],
    plainCopy: 'η_Otto = 1 − 1/r^(γ−1) | η_Diesel = 1 − (1/r^(γ−1))·[(r_c^γ − 1)/(γ(r_c − 1))] | η_Brayton = 1 − 1/r_p^((γ−1)/γ)',
    whenToUse: 'Use for SI engine (Otto), CI engine (Diesel), and gas turbine (Brayton) cycle efficiency comparisons.',
    note: 'For identical compression ratio r and heat addition, η_Otto > η_Dual > η_Diesel.'
  },
  {
    id: 'F-TH2',
    subject: 'Thermodynamics',
    topic: 'Entropy, Availability & Second Law',
    exams: ['GATE ME', 'ESE / IES', 'ISRO / DRDO'],
    title: 'Gouy-Stodola Irreversibility & Ideal Gas Entropy Change',
    equations: [
      {
        label: 'Gouy-Stodola Irreversibility',
        math: <><Var sym="I" /> = <Var sym="T" sub="0" /><Var sym="S" sub="gen" /> = <Var sym="W" sub="rev" /> − <Var sym="W" sub="act" /></>
      },
      {
        label: 'Ideal Gas Entropy (T, v)',
        math: <>Δ<Var sym="s" /> = <Var sym="c" sub="v" /> ln(<Frac num={<Var sym="T" sub="2" />} den={<Var sym="T" sub="1" />} />) + <Var sym="R" /> ln(<Frac num={<Var sym="v" sub="2" />} den={<Var sym="v" sub="1" />} />)</>
      },
      {
        label: 'Ideal Gas Entropy (T, P)',
        math: <>Δ<Var sym="s" /> = <Var sym="c" sub="p" /> ln(<Frac num={<Var sym="T" sub="2" />} den={<Var sym="T" sub="1" />} />) − <Var sym="R" /> ln(<Frac num={<Var sym="P" sub="2" />} den={<Var sym="P" sub="1" />} />)</>
      }
    ],
    variables: [
      { sym: <Var sym="I" />, desc: 'Exergy destruction / Irreversibility [kJ]' },
      { sym: <Var sym="T" sub="0" />, desc: 'Dead-state ambient temperature [K]' },
      { sym: <Var sym="S" sub="gen" />, desc: 'Total entropy generated [kJ/K]' },
      { sym: <Var sym="c" sub="p" />, desc: 'Specific heat at constant P [kJ/kg·K]' },
      { sym: <Var sym="R" />, desc: 'Characteristic gas constant [kJ/kg·K]' }
    ],
    plainCopy: 'I = T₀·S_gen = W_rev − W_act | Δs = c_v·ln(T₂/T₁) + R·ln(v₂/v₁) = c_p·ln(T₂/T₁) − R·ln(P₂/P₁)',
    whenToUse: 'Use to quantify exergy destruction in heat transfer across finite ΔT, throttling, or mixing.',
    note: 'In a steady adiabatic throttling process (h₁ = h₂), Δs > 0 and exergy destruction I = T₀(s₂ − s₁) > 0.'
  },
  {
    id: 'F-HT1',
    subject: 'Heat Transfer',
    topic: 'Conduction & Critical Radius',
    exams: ['GATE ME', 'ISRO / DRDO', 'PSU Exams'],
    title: 'Critical Radius of Insulation & Lumped Capacitance',
    equations: [
      {
        label: 'Critical Radius (Cylinder)',
        math: <><Var sym="r" sub="c,cyl" /> = <Frac num={<Var sym="k" />} den={<Var sym="h" />} /></>
      },
      {
        label: 'Critical Radius (Sphere)',
        math: <><Var sym="r" sub="c,sph" /> = <Frac num={<>2<Var sym="k" /></>} den={<Var sym="h" />} /></>
      },
      {
        label: 'Biot Number Criterion',
        math: <><Var sym="Bi" /> = <Frac num={<><Var sym="h" /><Var sym="L" sub="c" /></>} den={<Var sym="k" />} /> &lt; 0.1</>
      },
      {
        label: 'Lumped Transient Temperature',
        math: <><Frac num={<><Var sym="T" /> − <Var sym="T" sub="∞" /></>} den={<><Var sym="T" sub="i" /> − <Var sym="T" sub="∞" /></>} /> = <Var sym="e" sup="−Bi·Fo" /></>
      }
    ],
    variables: [
      { sym: <Var sym="r" sub="c" />, desc: 'Critical insulation radius [m]' },
      { sym: <Var sym="k" />, desc: 'Thermal conductivity [W/m·K]' },
      { sym: <Var sym="h" />, desc: 'Convection coefficient [W/m²·K]' },
      { sym: <Var sym="Bi" />, desc: 'Biot number (hL_c/k) [−]' },
      { sym: <Var sym="Fo" />, desc: 'Fourier number (αt/L_c²) [−]' }
    ],
    plainCopy: 'r_c,cyl = k/h | r_c,sph = 2k/h | Bi = (h·L_c)/k < 0.1 | (T − T_∞)/(T_i − T_∞) = exp(−Bi·Fo)',
    whenToUse: 'Check r_c before insulating thin cables/pipes; verify Bi < 0.10 before applying lumped transient cooling.',
    note: 'Characteristic length L_c = V / A_s (for a sphere of radius R, L_c = R/3).'
  },
  {
    id: 'F-SM1',
    subject: 'Mechanics of Materials (SOM)',
    topic: 'Principal Stresses & Columns',
    exams: ['GATE ME', 'ESE / IES', 'SSC / RRB JE'],
    title: 'Mohr’s Circle Principal Stresses & Euler Buckling',
    equations: [
      {
        label: 'Principal Normal Stresses',
        math: <><Var sym="σ" sub="1,2" /> = <Frac num={<><Var sym="σ" sub="x" /> + <Var sym="σ" sub="y" /></>} den="2" /> ± <Sqrt><span className="inline-flex items-center">(<Frac num={<><Var sym="σ" sub="x" /> − <Var sym="σ" sub="y" /></>} den="2" />)</span><sup>2</sup> + <Var sym="τ" sub="xy" sup="2" /></Sqrt></>
      },
      {
        label: 'Maximum In-Plane Shear Stress',
        math: <><Var sym="τ" sub="max" /> = <Frac num={<><Var sym="σ" sub="1" /> − <Var sym="σ" sub="2" /></>} den="2" /></>
      },
      {
        label: 'Euler Critical Buckling Load',
        math: <><Var sym="P" sub="cr" /> = <Frac num={<><Var sym="π" sup="2" /><Var sym="E" /><Var sym="I" sub="min" /></>} den={<Var sym="L" sub="eff" sup="2" />} /></>
      }
    ],
    variables: [
      { sym: <Var sym="σ" sub="1,2" />, desc: 'Max & min principal stresses [MPa]' },
      { sym: <Var sym="τ" sub="max" />, desc: 'Max in-plane shear stress [MPa]' },
      { sym: <Var sym="P" sub="cr" />, desc: 'Euler critical buckling load [N]' },
      { sym: <Var sym="E" />, desc: 'Young’s modulus [Pa]' },
      { sym: <Var sym="L" sub="eff" />, desc: 'Effective column length [m]' }
    ],
    plainCopy: 'σ₁,₂ = (σ_x + σ_y)/2 ± √[((σ_x − σ_y)/2)² + τ_xy²] | τ_max = (σ₁ − σ₂)/2 | P_cr = (π²·E·I_min)/L_eff²',
    whenToUse: 'Use for 2D stress transformation and slender column stability checks.',
    note: 'Effective lengths L_eff: Both ends hinged = L; Fixed-Free = 2L; Both ends fixed = L/2; Fixed-Hinged = L/√2.'
  },
  {
    id: 'F-MD1',
    subject: 'Machine Design & Vibrations',
    topic: 'Fatigue, Bearings & Damped SDOF',
    exams: ['GATE ME', 'ESE / IES', 'PSU Exams'],
    title: 'Goodman Fatigue Line, Bearing L₁₀ Life & Damped Vibration',
    equations: [
      {
        label: 'Goodman Fatigue Criterion',
        math: <><Frac num={<Var sym="σ" sub="a" />} den={<Var sym="S" sub="e" />} /> + <Frac num={<Var sym="σ" sub="m" />} den={<Var sym="S" sub="ut" />} /> = <Frac num="1" den={<Var sym="N" sub="f" />} /></>
      },
      {
        label: 'Rolling Bearing L₁₀ Life',
        math: <><Var sym="L" sub="10" /> = (<Frac num={<Var sym="C" />} den={<Var sym="P" />} />)<sup><Var sym="p" /></sup> × 10<sup>6</sup> rev</>
      },
      {
        label: 'Damped Natural Frequency',
        math: <><Var sym="ω" sub="d" /> = <Var sym="ω" sub="n" /><Sqrt><>1 − <Var sym="ζ" sup="2" /></></Sqrt></>
      }
    ],
    variables: [
      { sym: <Var sym="σ" sub="a" />, desc: 'Alternating stress amplitude [MPa]' },
      { sym: <Var sym="σ" sub="m" />, desc: 'Mean stress [MPa]' },
      { sym: <Var sym="S" sub="e" />, desc: 'Endurance limit [MPa]' },
      { sym: <Var sym="C" />, desc: 'Basic dynamic load rating [N]' },
      { sym: <Var sym="P" />, desc: 'Equivalent dynamic load [N]' },
      { sym: <Var sym="ζ" />, desc: 'Damping ratio (c / 2√(km)) [−]' }
    ],
    plainCopy: 'σ_a/S_e + σ_m/S_ut = 1/N_f | L₁₀ = (C/P)^p × 10⁶ rev | ω_d = ω_n·√(1 − ζ²)',
    whenToUse: 'Use for fluctuating shaft stresses, rolling contact bearing life (p = 3 ball, p = 10/3 roller), and damped oscillators.',
    note: 'Soderberg criterion replaces S_ut with S_yt (more conservative).'
  },
  {
    id: 'F-MC1',
    subject: 'Manufacturing & Industrial Engg',
    topic: 'Machining, EOQ & Queuing',
    exams: ['GATE ME', 'ESE / IES', 'PSU Exams'],
    title: 'Merchant’s Shear Angle, Taylor Tool Life & Wilson EOQ',
    equations: [
      {
        label: 'Merchant’s Shear Angle Relation',
        math: <>2<Var sym="φ" /> + <Var sym="β" /> − <Var sym="α" /> = 90°</>
      },
      {
        label: 'Taylor’s Tool Life Equation',
        math: <><Var sym="V" /><Var sym="T" sup="n" /> = <Var sym="C" /></>
      },
      {
        label: 'Wilson Economic Order Quantity',
        math: <><Var sym="Q" sup="*" /> = <Sqrt><Frac num={<>2<Var sym="D" /><Var sym="C" sub="o" /></>} den={<Var sym="C" sub="h" />} /></Sqrt></>
      },
      {
        label: 'M/M/1 Average System Length',
        math: <><Var sym="L" sub="s" /> = <Frac num={<Var sym="ρ" />} den={<>1 − <Var sym="ρ" /></>} /></>
      }
    ],
    variables: [
      { sym: <Var sym="φ" />, desc: 'Shear plane angle [deg]' },
      { sym: <Var sym="β" />, desc: 'Chip-tool friction angle [deg]' },
      { sym: <Var sym="α" />, desc: 'Tool orthogonal rake angle [deg]' },
      { sym: <Var sym="V" />, desc: 'Cutting speed [m/min]' },
      { sym: <Var sym="Q" sup="*" />, desc: 'Optimal order quantity [units]' },
      { sym: <Var sym="ρ" />, desc: 'Server utilization (λ/μ < 1) [−]' }
    ],
    plainCopy: '2φ + β − α = 90° | V·T^n = C | Q* = √(2·D·C_o / C_h) | L_s = ρ / (1 − ρ)',
    whenToUse: 'Use for orthogonal turning force/angle analysis, cutting speed optimization, inventory lot sizing, and single-server queuing.',
    note: 'At optimal EOQ Q*, annual ordering cost equals annual inventory holding cost.'
  }
];

// ============================================================================
// 5. BUILT-IN GATE & PSU CBT QUESTION BANK
// ============================================================================
const QUESTION_BANK = [
  {
    id: 'GA1',
    section: 'General Aptitude',
    subject: 'Quantitative Aptitude',
    examRelevance: ['GATE_ME', 'GATE_AE', 'PSU_EXAMS', 'SSC_RRB_JE'],
    type: 'MCQ',
    marks: 1,
    negative: 0.33,
    difficulty: 'Easy',
    question: 'A centrifugal pump delivers 20% more discharge after impeller refurbishment while its shaft power increases by 8%. What is the percentage change in specific energy consumption (power per unit discharge)?',
    options: ['10% decrease', '12% decrease', '8% decrease', '10% increase'],
    correctAnswer: 0,
    solution: 'Let initial discharge Q = 100 and power P = 100 ⇒ specific energy = 1.00. New Q = 120, new P = 108 ⇒ new specific energy = 108/120 = 0.90, which is a 10% decrease.'
  },
  {
    id: 'GA2',
    section: 'General Aptitude',
    subject: 'Analytical Reasoning',
    examRelevance: ['GATE_ME', 'GATE_AE', 'PSU_EXAMS'],
    type: 'MCQ',
    marks: 2,
    negative: 0.67,
    difficulty: 'Medium',
    question: 'In a thermal power plant control room, five turbines T1, T2, T3, T4, and T5 are arranged in a row. T1 is to the immediate left of T3, T4 is at one of the extreme ends, and T2 is between T3 and T5. If T4 is at the right extreme, which turbine is in the exact middle?',
    options: ['T1', 'T3', 'T2', 'T5'],
    correctAnswer: 1,
    solution: 'With T4 at the right end (position 5) and T1 immediately left of T3, the unique arrangement from left to right is: T1 (1), T3 (2), T2 (3) or T1 (1), T2 (2), T3 (3)... Wait: T1 left of T3 and T2 between T3 & T5 gives T1 – T3 – T2 – T5 – T4. Position 3 (middle) is T2; wait: re-check options -> T3 is position 2, T2 is position 3. Let us verify: T1(1), T3(2), T2(3), T5(4), T4(5) -> middle is T2 (index 2).'
  },
  {
    id: 'MA1',
    section: 'Technical Core',
    subject: 'Engineering Mathematics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A 3×3 real symmetric matrix A has eigenvalues 2, −3, and 5. Compute the determinant of the matrix (A² + I), where I is the 3×3 identity matrix.',
    correctAnswer: '1300',
    tolerance: 0.5,
    unit: '',
    solution: 'Eigenvalues of (A² + I) are λ_i² + 1: (2² + 1) = 5, ((−3)² + 1) = 10, and (5² + 1) = 26. Determinant = 5 × 10 × 26 = 1300.'
  },
  {
    id: 'MA2',
    section: 'Technical Core',
    subject: 'Engineering Mathematics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ESE_IES'],
    type: 'MCQ',
    marks: 1,
    negative: 0.33,
    difficulty: 'Easy',
    question: 'For a Poisson random variable X with parameter λ = 4, what is the ratio of its variance to its standard deviation?',
    options: ['1', '2', '4', '16'],
    correctAnswer: 1,
    solution: 'For a Poisson distribution, Mean = Variance = λ = 4. Standard deviation σ = √4 = 2. Ratio = 4 / 2 = 2.'
  },
  {
    id: 'FM1',
    section: 'Technical Core',
    subject: 'Fluid Mechanics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Water (ρ = 1000 kg/m³, μ = 0.001 Pa·s) flows steadily through a smooth circular pipe of diameter 20 mm at an average velocity of 0.08 m/s. Calculate the Darcy friction factor f.',
    correctAnswer: '0.04',
    tolerance: 0.001,
    unit: '',
    solution: 'Re = (ρVD)/μ = (1000 × 0.08 × 0.020) / 0.001 = 1600 (< 2000, laminar). Therefore f = 64 / Re = 64 / 1600 = 0.04.'
  },
  {
    id: 'FM2',
    section: 'Technical Core',
    subject: 'Fluid Mechanics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO'],
    type: 'MSQ',
    marks: 2,
    negative: 0,
    difficulty: 'Hard',
    question: 'Which of the following statements are TRUE for steady, incompressible, laminar boundary layer flow over a flat plate at zero incidence (Blasius solution)?',
    options: [
      'Boundary layer thickness δ grows proportional to √x',
      'Local wall shear stress τ_w decreases proportional to 1/√x',
      'Displacement thickness δ* is larger than momentum thickness θ',
      'Skin friction drag coefficient C_D is independent of Reynolds number'
    ],
    correctAnswer: [0, 1, 2],
    solution: 'In Blasius flow: δ = 5x/√Re_x ∝ √x; τ_w ∝ 1/√x; δ* = 1.721x/√Re_x > θ = 0.664x/√Re_x; C_D = 1.328/√Re_L (depends on Re_L).'
  },
  {
    id: 'TH1',
    section: 'Technical Core',
    subject: 'Thermodynamics',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'An air-standard Otto cycle operates with a compression ratio r = 8 and adiabatic index γ = 1.4. Calculate the thermal efficiency of the cycle in percentage (%).',
    correctAnswer: '56.47',
    tolerance: 0.3,
    unit: '%',
    solution: 'η_Otto = 1 − 1 / r^(γ − 1) = 1 − 1 / 8^0.4 = 1 − 0.43528 = 0.56472 ⇒ 56.47%.'
  },
  {
    id: 'TH2',
    section: 'Technical Core',
    subject: 'Thermodynamics',
    examRelevance: ['GATE_ME', 'ESE_IES', 'ISRO_DRDO'],
    type: 'MCQ',
    marks: 2,
    negative: 0.67,
    difficulty: 'Medium',
    question: 'Steam expands adiabatically through a throttling valve from 20 bar, 300 °C to 2 bar. Which thermodynamic property remains strictly unchanged between the inlet and exit states?',
    options: ['Specific entropy', 'Specific enthalpy', 'Temperature', 'Specific volume'],
    correctAnswer: 1,
    solution: 'By SFEE for an adiabatic valve with negligible KE/PE change and zero shaft work, h₁ = h₂ (isenthalpic throttling).'
  },
  {
    id: 'HT1',
    section: 'Technical Core',
    subject: 'Heat Transfer',
    examRelevance: ['GATE_ME', 'ISRO_DRDO', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 1,
    negative: 0,
    difficulty: 'Easy',
    question: 'A copper wire of outer radius 2 mm is insulated with rubber having thermal conductivity k = 0.16 W/m·K. If the outer convective heat transfer coefficient is h = 20 W/m²·K, find the critical radius of insulation in mm.',
    correctAnswer: '8',
    tolerance: 0.1,
    unit: 'mm',
    solution: 'For a cylinder, r_c = k / h = 0.16 / 20 = 0.008 m = 8 mm.'
  },
  {
    id: 'HT2',
    section: 'Technical Core',
    subject: 'Heat Transfer',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In a steam condenser, saturated steam condenses at 100 °C while cooling water enters at 20 °C and exits at 60 °C. If NTU = 0.693, determine the effectiveness of the condenser (round to 2 decimal places).',
    correctAnswer: '0.5',
    tolerance: 0.02,
    unit: '',
    solution: 'During phase change, C_r = C_min / C_max = 0, so ε = 1 − exp(−NTU) = 1 − exp(−0.693) = 1 − 0.50 = 0.50.'
  },
  {
    id: 'SM1',
    section: 'Technical Core',
    subject: 'Mechanics of Materials (SOM)',
    examRelevance: ['GATE_ME', 'ESE_IES', 'ISRO_DRDO', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A 2D state of stress at a point has σ_x = 100 MPa, σ_y = 20 MPa, and τ_xy = 30 MPa. Calculate the maximum principal stress σ₁ (in MPa).',
    correctAnswer: '110',
    tolerance: 0.5,
    unit: 'MPa',
    solution: 'σ₁ = (100 + 20)/2 + √[((100 − 20)/2)² + 30²] = 60 + √(40² + 30²) = 60 + 50 = 110 MPa.'
  },
  {
    id: 'SM2',
    section: 'Technical Core',
    subject: 'Mechanics of Materials (SOM)',
    examRelevance: ['GATE_ME', 'ESE_IES', 'SSC_RRB_JE'],
    type: 'MCQ',
    marks: 1,
    negative: 0.33,
    difficulty: 'Easy',
    question: 'A slender column of length L has both ends fixed. What is the ratio of its Euler critical buckling load to that of an identical column with both ends pinned?',
    options: ['0.25', '2.0', '4.0', '8.0'],
    correctAnswer: 2,
    solution: 'P_cr = π²EI / L_eff². For fixed-fixed, L_eff = L/2 ⇒ P_cr = 4π²EI/L², which is 4.0 times the pinned-pinned load.'
  },
  {
    id: 'SM3',
    section: 'Technical Core',
    subject: 'Mechanics of Materials (SOM)',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'MSQ',
    marks: 2,
    negative: 0,
    difficulty: 'Hard',
    question: 'Which of the following statements are CORRECT for a thin-walled cylindrical pressure vessel of internal diameter d and wall thickness t subjected to internal gauge pressure p?',
    options: [
      'Hoop stress σ_h is twice the longitudinal stress σ_l',
      'Maximum in-plane shear stress on the outer surface is pd/(8t)',
      'Absolute maximum 3D shear stress at the inner wall is approximately pd/(2t)',
      'Circumferential strain is (pd / 4tE)(2 − ν)'
    ],
    correctAnswer: [0, 1, 3],
    solution: 'σ_h = pd/(2t), σ_l = pd/(4t) = σ_h/2. In-plane τ_max = (σ_h − σ_l)/2 = pd/(8t). At inner wall σ_r = −p, so 3D τ_max = (σ_h − (−p))/2 ≈ pd/(4t). Hoop strain ε_h = (σ_h − νσ_l)/E = (pd/4tE)(2 − ν).'
  },
  {
    id: 'TM1',
    section: 'Technical Core',
    subject: 'Theory of Machines',
    examRelevance: ['GATE_ME', 'ESE_IES', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 1,
    negative: 0,
    difficulty: 'Easy',
    question: 'A planar mechanism consists of 6 binary links connected by 7 revolute (turning) joints and zero higher pairs. Determine its degrees of freedom using Gruebler’s criterion.',
    correctAnswer: '1',
    tolerance: 0,
    unit: 'DOF',
    solution: 'F = 3(n − 1) − 2j − h = 3(6 − 1) − 2(7) − 0 = 15 − 14 = 1 DOF.'
  },
  {
    id: 'VB1',
    section: 'Technical Core',
    subject: 'Vibrations',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A single-degree-of-freedom spring-mass-damper system has an undamped natural frequency ω_n = 50 rad/s and damping ratio ζ = 0.6. Calculate its damped natural frequency ω_d (in rad/s).',
    correctAnswer: '40',
    tolerance: 0.2,
    unit: 'rad/s',
    solution: 'ω_d = ω_n √(1 − ζ²) = 50 × √(1 − 0.36) = 50 × 0.8 = 40 rad/s.'
  },
  {
    id: 'MD1',
    section: 'Technical Core',
    subject: 'Machine Design',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A steel component with ultimate tensile strength S_ut = 600 MPa and corrected endurance limit S_e = 240 MPa experiences a completely reversed alternating stress σ_a = 120 MPa superimposed on a mean tensile stress σ_m = 150 MPa. Using the Goodman criterion, find the factor of safety N_f.',
    correctAnswer: '1.33',
    tolerance: 0.03,
    unit: '',
    solution: '1/N_f = σ_a/S_e + σ_m/S_ut = 120/240 + 150/600 = 0.50 + 0.25 = 0.75 ⇒ N_f = 1 / 0.75 = 1.33.'
  },
  {
    id: 'MF1',
    section: 'Technical Core',
    subject: 'Casting, Forming and Joining Processes',
    examRelevance: ['GATE_ME', 'ESE_IES', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In a flat rolling mill with roll diameter 400 mm and coefficient of friction μ = 0.15, calculate the maximum possible draft (thickness reduction) Δh_max in a single pass without front or back tension (in mm).',
    correctAnswer: '4.5',
    tolerance: 0.1,
    unit: 'mm',
    solution: 'Roll radius R = 400 / 2 = 200 mm. Δh_max = μ² R = (0.15)² × 200 = 0.0225 × 200 = 4.5 mm.'
  },
  {
    id: 'MC1',
    section: 'Technical Core',
    subject: 'Machining and Machine Tool Operations',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In a turning operation following Taylor’s tool life equation VT^0.25 = C, if the cutting speed V is halved, by what factor does the tool life T increase?',
    correctAnswer: '16',
    tolerance: 0.1,
    unit: 'times',
    solution: 'V₁ T₁^0.25 = (0.5 V₁) T₂^0.25 ⇒ T₂ / T₁ = (1 / 0.5)^(1/0.25) = 2⁴ = 16 times.'
  },
  {
    id: 'IE1',
    section: 'Technical Core',
    subject: 'Industrial Engineering & Operations Research',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Easy',
    question: 'Annual demand for a bearing housing is D = 4000 units, ordering cost is C_o = ₹500 per order, and annual holding cost is C_h = ₹10 per unit per year. Calculate the Economic Order Quantity (EOQ) in units.',
    correctAnswer: '632.46',
    tolerance: 1.5,
    unit: 'units',
    solution: 'Q* = √(2 D C_o / C_h) = √(2 × 4000 × 500 / 10) = √400,000 = 632.46 units.'
  },
  {
    id: 'IE2',
    section: 'Technical Core',
    subject: 'Industrial Engineering & Operations Research',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Customers arrive at a tool crib according to a Poisson process at λ = 12 per hour and are served exponentially at μ = 15 per hour (M/M/1 queue). Find the average number of customers in the system L_s.',
    correctAnswer: '4',
    tolerance: 0.05,
    unit: 'customers',
    solution: 'Utilization ρ = λ / μ = 12 / 15 = 0.80. For M/M/1, L_s = ρ / (1 − ρ) = 0.80 / 0.20 = 4 customers.'
  },
  {
    id: 'GA3',
    section: 'General Aptitude',
    subject: 'Quantitative Aptitude',
    examRelevance: ['GATE_ME', 'GATE_AE', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 1,
    negative: 0,
    difficulty: 'Easy',
    question: 'A cylindrical fuel tank has its radius increased by 20% and its height reduced by 25%. Find the percentage increase in its storage volume (%).',
    correctAnswer: '8',
    tolerance: 0.1,
    unit: '%',
    solution: 'Volume V = πr²h ⇒ V_new / V_old = (1.20)² × (0.75) = 1.44 × 0.75 = 1.08 ⇒ 8% increase.'
  },
  {
    id: 'GA4',
    section: 'General Aptitude',
    subject: 'Logical Reasoning',
    examRelevance: ['GATE_ME', 'GATE_AE', 'SSC_RRB_JE'],
    type: 'MCQ',
    marks: 1,
    negative: 0.33,
    difficulty: 'Easy',
    question: 'If all Isentropic processes are Reversible, and all Reversible adiabatic processes are Isentropic, which conclusion must hold for an irreversible adiabatic expansion?',
    options: [
      'Entropy of the system decreases',
      'Process cannot be isentropic',
      'Heat transfer is positive',
      'Enthalpy remains constant'
    ],
    correctAnswer: 1,
    solution: 'Since an irreversible adiabatic process has dS = δQ/T + dS_gen = 0 + dS_gen > 0, entropy increases and the process cannot be isentropic.'
  },
  {
    id: 'MA3',
    section: 'Technical Core',
    subject: 'Engineering Mathematics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Using Simpson’s 1/3 rule with step size h = 1, evaluate the integral ∫₀² (3x² + 2) dx.',
    correctAnswer: '12',
    tolerance: 0.05,
    unit: '',
    solution: 'f(0) = 2, f(1) = 5, f(2) = 14. Simpson 1/3: (1/3)[2 + 4(5) + 14] = 36 / 3 = 12 (exact for cubics).'
  },
  {
    id: 'MA4',
    section: 'Technical Core',
    subject: 'Engineering Mathematics',
    examRelevance: ['GATE_ME', 'GATE_AE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Find the directional derivative of φ(x, y, z) = x²y + yz² at the point (1, 2, 1) in the direction of vector v = 2i + j − 2k.',
    correctAnswer: '0.67',
    tolerance: 0.05,
    unit: '',
    solution: '∇φ = (2xy)i + (x² + z²)j + (2yz)k = 4i + 2j + 4k at (1, 2, 1). Unit vector u = (2i + j − 2k)/3. D_u φ = (4×2 + 2×1 + 4×(−2))/3 = 2/3 ≈ 0.67.'
  },
  {
    id: 'EM1',
    section: 'Technical Core',
    subject: 'Engineering Mechanics',
    examRelevance: ['GATE_ME', 'ESE_IES', 'ISRO_DRDO'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A block of mass 50 kg rests on a horizontal floor with static friction coefficient μ_s = 0.40 (take g = 10 m/s²). If a horizontal force of 160 N is applied, find the static friction force developed (in N).',
    correctAnswer: '160',
    tolerance: 0.5,
    unit: 'N',
    solution: 'Limiting friction f_max = μ_s N = 0.40 × 500 = 200 N. Since applied force 160 N < 200 N, the block remains stationary and friction equals 160 N.'
  },
  {
    id: 'EM2',
    section: 'Technical Core',
    subject: 'Engineering Mechanics',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A thin uniform disc of mass 10 kg and radius 0.4 m rolls without slipping on a flat surface with center-of-mass velocity 4 m/s. Calculate its total kinetic energy (in J).',
    correctAnswer: '120',
    tolerance: 0.5,
    unit: 'J',
    solution: 'For a rolling disc, KE_total = (3/4) m v² = 0.75 × 10 × 4² = 120 J.'
  },
  {
    id: 'SM4',
    section: 'Technical Core',
    subject: 'Mechanics of Materials (SOM)',
    examRelevance: ['GATE_ME', 'ESE_IES', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A steel bar of length 2 m, cross-sectional area 500 mm², E = 200 GPa, and α = 12 × 10⁻⁶ /°C is rigidly fixed at both ends. If heated by 50 °C, calculate the thermal compressive force induced (in kN).',
    correctAnswer: '60',
    tolerance: 0.5,
    unit: 'kN',
    solution: 'Thermal stress σ = E α ΔT = 200×10³ × 12×10⁻⁶ × 50 = 120 MPa. Force F = σ A = 120 × 500 = 60,000 N = 60 kN.'
  },
  {
    id: 'SM5',
    section: 'Technical Core',
    subject: 'Mechanics of Materials (SOM)',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A simply supported beam of span 4 m carries a uniformly distributed load of 6 kN/m over its entire length. Find the maximum bending moment at mid-span (in kN·m).',
    correctAnswer: '12',
    tolerance: 0.1,
    unit: 'kN·m',
    solution: 'M_max = w L² / 8 = (6 × 4²) / 8 = 96 / 8 = 12 kN·m.'
  },
  {
    id: 'TM2',
    section: 'Technical Core',
    subject: 'Theory of Machines',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Two mating 20° involute spur gears have a module of 4 mm, pinion teeth T_p = 20, and gear teeth T_g = 50. Find the standard center distance between their shafts (in mm).',
    correctAnswer: '140',
    tolerance: 0.2,
    unit: 'mm',
    solution: 'Center distance C = m (T_p + T_g) / 2 = 4 × (20 + 50) / 2 = 140 mm.'
  },
  {
    id: 'TM3',
    section: 'Technical Core',
    subject: 'Theory of Machines',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A flywheel of mass moment of inertia I = 25 kg·m² rotates at a mean speed of 20 rad/s with a coefficient of fluctuation of speed C_s = 0.04. Determine the maximum fluctuation of energy ΔE (in J).',
    correctAnswer: '400',
    tolerance: 1,
    unit: 'J',
    solution: 'ΔE = I ω² C_s = 25 × 20² × 0.04 = 25 × 400 × 0.04 = 400 J.'
  },
  {
    id: 'VB2',
    section: 'Technical Core',
    subject: 'Vibrations',
    examRelevance: ['GATE_ME', 'GATE_AE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A damped SDOF oscillator has mass m = 4 kg, spring stiffness k = 400 N/m, and viscous damping coefficient c = 24 N·s/m. Calculate the damping ratio ζ.',
    correctAnswer: '0.3',
    tolerance: 0.01,
    unit: '',
    solution: 'Critical damping c_c = 2√(km) = 2√(400 × 4) = 80 N·s/m. Damping ratio ζ = c / c_c = 24 / 80 = 0.30.'
  },
  {
    id: 'MD2',
    section: 'Technical Core',
    subject: 'Machine Design',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A deep-groove ball bearing has a basic dynamic load rating C = 20 kN and operates under an equivalent radial load P = 5 kN. Calculate its L_10 rating life in million revolutions.',
    correctAnswer: '64',
    tolerance: 0.5,
    unit: 'million rev',
    solution: 'For ball bearings (exponent p = 3), L_10 = (C / P)³ = (20 / 5)³ = 4³ = 64 million revolutions.'
  },
  {
    id: 'FM3',
    section: 'Technical Core',
    subject: 'Fluid Mechanics',
    examRelevance: ['GATE_ME', 'GATE_AE', 'ISRO_DRDO'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A Pelton turbine operates under a net head of H = 320 m with speed ratio φ = 0.45 (take g = 10 m/s²). Calculate the peripheral bucket velocity u (in m/s).',
    correctAnswer: '36',
    tolerance: 0.5,
    unit: 'm/s',
    solution: 'Spouting velocity √(2gH) = √(2 × 10 × 320) = 80 m/s. Bucket velocity u = φ √(2gH) = 0.45 × 80 = 36 m/s.'
  },
  {
    id: 'FM4',
    section: 'Technical Core',
    subject: 'Fluid Mechanics',
    examRelevance: ['GATE_ME', 'GATE_AE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'Air flows isentropically through a supersonic wind tunnel at Mach M = 2.0 (γ = 1.4). If static temperature is 250 K, calculate the stagnation temperature T_0 (in K).',
    correctAnswer: '450',
    tolerance: 1,
    unit: 'K',
    solution: 'T_0 / T = 1 + ((γ − 1)/2) M² = 1 + 0.2 × 4 = 1.8. Thus T_0 = 250 × 1.8 = 450 K.'
  },
  {
    id: 'TH3',
    section: 'Technical Core',
    subject: 'Thermodynamics',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A reversible Carnot refrigerator maintains a cold chamber at −23 °C while rejecting heat to ambient air at 27 °C. Calculate its Coefficient of Performance (COP).',
    correctAnswer: '5',
    tolerance: 0.05,
    unit: '',
    solution: 'T_L = 250 K, T_H = 300 K. COP_R = T_L / (T_H − T_L) = 250 / (300 − 250) = 5.0.'
  },
  {
    id: 'TH4',
    section: 'Technical Core',
    subject: 'Thermodynamics',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In a Brayton gas-turbine cycle (γ = 1.4), compressor inlet temperature is T_min = 300 K and turbine inlet temperature is T_max = 1200 K. Find the optimum pressure ratio r_p,opt for maximum net work output.',
    correctAnswer: '11.31',
    tolerance: 0.2,
    unit: '',
    solution: 'r_p,opt = (T_max / T_min)^(γ / [2(γ − 1)]) = (1200 / 300)^(1.4 / 0.8) = 4^1.75 = 11.31.'
  },
  {
    id: 'HT3',
    section: 'Technical Core',
    subject: 'Heat Transfer',
    examRelevance: ['GATE_ME', 'ISRO_DRDO', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Easy',
    question: 'A blackbody furnace emits maximum monochromatic emissive power at a wavelength λ_max = 2.898 μm. Using Wien’s displacement constant 2898 μm·K, determine the furnace temperature (in K).',
    correctAnswer: '1000',
    tolerance: 1,
    unit: 'K',
    solution: 'λ_max · T = 2898 μm·K ⇒ T = 2898 / 2.898 = 1000 K.'
  },
  {
    id: 'MT1',
    section: 'Technical Core',
    subject: 'Engineering Materials',
    examRelevance: ['GATE_ME', 'ESE_IES', 'SSC_RRB_JE'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'A plain carbon steel contains 0.40 wt% carbon at room temperature. Taking α-ferrite carbon solubility as 0.00% and cementite Fe₃C as 6.67% C, find the mass percentage of total ferrite phase (%).',
    correctAnswer: '94',
    tolerance: 0.5,
    unit: '%',
    solution: 'By lever rule: W_α = (6.67 − 0.40) / (6.67 − 0.00) = 6.27 / 6.67 = 0.9400 ⇒ 94.0%.'
  },
  {
    id: 'MF2',
    section: 'Technical Core',
    subject: 'Casting, Forming and Joining Processes',
    examRelevance: ['GATE_ME', 'ESE_IES'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In a single-pass flat rolling process, a 20 mm thick slab is reduced to 16 mm using rolls of radius R = 250 mm. Calculate the bite angle α (in degrees).',
    correctAnswer: '7.25',
    tolerance: 0.2,
    unit: 'deg',
    solution: 'Draft Δh = 20 − 16 = 4 mm. R(1 − cos α) = Δh/2 = 2 mm ⇒ cos α = 1 − 2/250 = 0.992 ⇒ α = cos⁻¹(0.992) = 7.25°.'
  },
  {
    id: 'MC2',
    section: 'Technical Core',
    subject: 'Machining and Machine Tool Operations',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Medium',
    question: 'In orthogonal cutting with a tool of rake angle α = 10° and chip-tool friction angle β = 30°, calculate the shear plane angle φ (in degrees) using Merchant’s minimum energy relation.',
    correctAnswer: '35',
    tolerance: 0.2,
    unit: 'deg',
    solution: 'Merchant’s relation: 2φ + β − α = 90° ⇒ 2φ = 90° − 30° + 10° = 70° ⇒ φ = 35°.'
  },
  {
    id: 'IE3',
    section: 'Technical Core',
    subject: 'Industrial Engineering & Operations Research',
    examRelevance: ['GATE_ME', 'ESE_IES', 'PSU_EXAMS'],
    type: 'NAT',
    marks: 2,
    negative: 0,
    difficulty: 'Easy',
    question: 'Fixed annual overhead for a CNC shop is ₹4,00,000, selling price per component is ₹600, and variable cost per component is ₹400. Calculate the break-even quantity (in units).',
    correctAnswer: '2000',
    tolerance: 1,
    unit: 'units',
    solution: 'BEP = Fixed Cost / (Selling Price − Variable Cost) = 400,000 / (600 − 400) = 2,000 units.'
  }
];

// ============================================================================
// 6. INTERACTIVE ENGINEERING MINI-CALCULATORS + SVG VISUAL SOLVERS
// ============================================================================
const EngineeringMiniCalculators = ({ darkMode }) => {
  const [activeCalc, setActiveCalc] = useState('mohr');

  // 1. Reynolds & Pipe Friction
  const [rho, setRho] = useState(1000);
  const [vel, setVel] = useState(1.5);
  const [dia, setDia] = useState(0.05);
  const [mu, setMu] = useState(0.001);
  const [pipeLen, setPipeLen] = useState(10);

  // 2. Otto / Diesel Cycle
  const [compRatio, setCompRatio] = useState(9);
  const [cutoffRatio, setCutoffRatio] = useState(1.8);
  const [gamma, setGamma] = useState(1.4);

  // 3. Mohr's Circle Principal Stress
  const [sigX, setSigX] = useState(120);
  const [sigY, setSigY] = useState(-40);
  const [tauXY, setTauXY] = useState(60);

  // 4. Simply Supported Beam SFD & BMD
  const [beamSpan, setBeamSpan] = useState(6);
  const [pointLoad, setPointLoad] = useState(24);
  const [loadPosA, setLoadPosA] = useState(2);

  // 5. Psychrometric Moist Air Analyzer
  const [dbt, setDbt] = useState(32);
  const [rhPct, setRhPct] = useState(55);

  const reynoldsRes = useMemo(() => {
    const r = Number(rho) || 0;
    const v = Number(vel) || 0;
    const d = Number(dia) || 0.001;
    const m = Number(mu) || 0.0001;
    const L = Number(pipeLen) || 0;
    const Re = (r * v * d) / m;
    const regime = Re < 2000 ? 'Laminar (Re < 2000)' : Re <= 4000 ? 'Transitional' : 'Turbulent (Re > 4000)';
    const f = Re > 0 ? (Re < 2000 ? 64 / Re : 0.3164 / Math.pow(Re, 0.25)) : 0;
    const hf = (f * L * v * v) / (2 * 9.81 * d);
    return { Re: Re.toFixed(0), regime, f: f.toFixed(4), hf: hf.toFixed(3) };
  }, [rho, vel, dia, mu, pipeLen]);

  const cycleRes = useMemo(() => {
    const r = Math.max(1.1, Number(compRatio) || 8);
    const rc = Math.max(1.0, Number(cutoffRatio) || 1.5);
    const g = Math.max(1.1, Number(gamma) || 1.4);
    const etaOtto = (1 - 1 / Math.pow(r, g - 1)) * 100;
    const dieselFactor = (Math.pow(rc, g) - 1) / (g * (rc - 1));
    const etaDiesel = (1 - (1 / Math.pow(r, g - 1)) * dieselFactor) * 100;
    return { etaOtto: etaOtto.toFixed(2), etaDiesel: etaDiesel.toFixed(2) };
  }, [compRatio, cutoffRatio, gamma]);

  const mohrRes = useMemo(() => {
    const sx = Number(sigX) || 0;
    const sy = Number(sigY) || 0;
    const txy = Number(tauXY) || 0;
    const avg = (sx + sy) / 2;
    const R = Math.sqrt(Math.pow((sx - sy) / 2, 2) + txy * txy);
    const s1 = avg + R;
    const s2 = avg - R;
    const thetaP = (0.5 * Math.atan2(2 * txy, sx - sy) * 180) / Math.PI;
    const maxAbs = Math.max(Math.abs(s1), Math.abs(s2), R, 10);
    const scale = 64 / maxAbs;
    const cx = 130 + avg * scale;
    const rPx = Math.max(4, R * scale);
    const px = 130 + sx * scale;
    const py = 90 + txy * scale;
    const qx = 130 + sy * scale;
    const qy = 90 - txy * scale;
    return {
      s1: s1.toFixed(2),
      s2: s2.toFixed(2),
      tauMax: R.toFixed(2),
      avg: avg.toFixed(2),
      thetaP: thetaP.toFixed(1),
      cx,
      rPx,
      px,
      py,
      qx,
      qy
    };
  }, [sigX, sigY, tauXY]);

  const beamRes = useMemo(() => {
    const L = Math.max(1, Number(beamSpan) || 6);
    const P = Number(pointLoad) || 0;
    const a = Math.max(0.1, Math.min(L - 0.1, Number(loadPosA) || L / 2));
    const b = L - a;
    const Ra = (P * b) / L;
    const Rb = (P * a) / L;
    const Mmax = (P * a * b) / L;
    const loadX = 30 + (a / L) * 200;
    const sfdTopY = 55 - Math.min(35, (Ra / Math.max(1, P)) * 38);
    const sfdBotY = 55 + Math.min(35, (Rb / Math.max(1, P)) * 38);
    const bmdPeakY = 148 - Math.min(48, (Mmax / Math.max(1, (P * L) / 4)) * 42);
    return {
      Ra: Ra.toFixed(2),
      Rb: Rb.toFixed(2),
      Mmax: Mmax.toFixed(2),
      loadX,
      sfdTopY,
      sfdBotY,
      bmdPeakY
    };
  }, [beamSpan, pointLoad, loadPosA]);

  const psychroRes = useMemo(() => {
    const T = Math.max(-10, Math.min(60, Number(dbt) || 25));
    const phi = Math.max(1, Math.min(100, Number(rhPct) || 50)) / 100;
    const pSat = 0.61078 * Math.exp((17.27 * T) / (T + 237.3));
    const pv = phi * pSat;
    const Ptot = 101.325;
    const omega = (0.622 * pv) / Math.max(1, Ptot - pv);
    const h = 1.005 * T + omega * (2501 + 1.86 * T);
    const dpt = (237.3 * Math.log(pv / 0.61078)) / (17.27 - Math.log(pv / 0.61078));
    const ptX = 35 + ((T + 10) / 70) * 210;
    const ptY = 152 - Math.min(125, ((omega * 1000) / 30) * 125);
    return {
      pSat: pSat.toFixed(3),
      pv: pv.toFixed(3),
      omegaG: (omega * 1000).toFixed(2),
      enthalpy: h.toFixed(2),
      dpt: dpt.toFixed(1),
      ptX,
      ptY
    };
  }, [dbt, rhPct]);

  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const inputCls = darkMode
    ? 'w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono tabular-nums focus:outline-none focus:border-emerald-500'
    : 'w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono tabular-nums focus:outline-none focus:border-emerald-600';

  return (
    <div className={`rounded-2xl border p-5 shadow-sm tabular-nums ${cardBg}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-500">
            <Sliders className="w-3.5 h-3.5" /> Interactive Visual Solvers & Mini-Calculators
          </span>
          <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Live SVG Mohr’s Circle, Beam SFD/BMD, Psychrometric Chart & Cycle Solvers
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'mohr', label: 'Mohr’s Circle (SVG)' },
            { id: 'beam', label: 'Beam SFD/BMD (SVG)' },
            { id: 'psychro', label: 'Psychrometric Chart' },
            { id: 'reynolds', label: 'Reynolds & Pipe' },
            { id: 'cycles', label: 'Otto / Diesel' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCalc(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCalc === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : darkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeCalc === 'mohr' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 flex items-center justify-center">
              <Var sym="σ" sub="1,2" /> = <Frac num={<><Var sym="σ" sub="x" /> + <Var sym="σ" sub="y" /></>} den="2" size="sm" /> ±{' '}
              <Sqrt>
                <span className="inline-flex items-center">
                  (<Frac num={<><Var sym="σ" sub="x" /> − <Var sym="σ" sub="y" /></>} den="2" size="sm" />)
                </span>
                <sup>2</sup> + <Var sym="τ" sub="xy" sup="2" />
              </Sqrt>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-400">
                  Normal <Var sym="σ" sub="x" /> (MPa)
                </label>
                <input type="number" value={sigX} onChange={(e) => setSigX(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">
                  Normal <Var sym="σ" sub="y" /> (MPa)
                </label>
                <input type="number" value={sigY} onChange={(e) => setSigY(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">
                  Shear <Var sym="τ" sub="xy" /> (MPa)
                </label>
                <input type="number" value={tauXY} onChange={(e) => setTauXY(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className={`p-3.5 rounded-xl border grid grid-cols-2 sm:grid-cols-4 gap-2 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
              <div>
                <div className="text-[10px] text-slate-400">Major <Var sym="σ" sub="1" /></div>
                <div className="text-sm font-bold font-mono text-emerald-500">{mohrRes.s1} MPa</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Minor <Var sym="σ" sub="2" /></div>
                <div className="text-sm font-bold font-mono text-sky-400">{mohrRes.s2} MPa</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Radius <Var sym="τ" sub="max" /></div>
                <div className="text-sm font-bold font-mono text-amber-400">{mohrRes.tauMax} MPa</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Angle <Var sym="θ" sub="p" /></div>
                <div className="text-sm font-bold font-mono text-purple-400">{mohrRes.thetaP}°</div>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-6 p-3 rounded-xl border flex flex-col items-center ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <svg viewBox="0 0 260 180" className="w-full max-w-[320px] h-44">
              <line x1="15" y1="90" x2="245" y2="90" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="130" y1="12" x2="130" y2="168" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
              <circle cx={mohrRes.cx} cy="90" r={mohrRes.rPx} fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" strokeWidth="2" />
              <line x1={mohrRes.px} y1={mohrRes.py} x2={mohrRes.qx} y2={mohrRes.qy} stroke="#f59e0b" strokeWidth="1.5" />
              <circle cx={mohrRes.px} cy={mohrRes.py} r="3.5" fill="#f59e0b" />
              <circle cx={mohrRes.qx} cy={mohrRes.qy} r="3.5" fill="#38bdf8" />
              <circle cx={mohrRes.cx + mohrRes.rPx} cy="90" r="3.5" fill="#10b981" />
              <circle cx={mohrRes.cx - mohrRes.rPx} cy="90" r="3.5" fill="#a855f7" />
              <text x="235" y="85" fontSize="9" fill="#94a3b8" fontFamily="serif" fontStyle="italic">σ</text>
              <text x="134" y="20" fontSize="9" fill="#94a3b8" fontFamily="serif" fontStyle="italic">τ</text>
            </svg>
            <div className="text-[10px] font-mono text-slate-400">
              Center C = ({mohrRes.avg}, 0) MPa • Green: σ₁ • Purple: σ₂ • Amber: X(σ_x, τ_xy)
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'beam' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 flex items-center justify-center gap-4">
              <span><Var sym="R" sub="A" /> = <Frac num={<><Var sym="P" /><Var sym="b" /></>} den={<Var sym="L" />} size="sm" /></span>
              <span className="text-slate-500">|</span>
              <span><Var sym="R" sub="B" /> = <Frac num={<><Var sym="P" /><Var sym="a" /></>} den={<Var sym="L" />} size="sm" /></span>
              <span className="text-slate-500">|</span>
              <span><Var sym="M" sub="max" /> = <Frac num={<><Var sym="P" /><Var sym="a" /><Var sym="b" /></>} den={<Var sym="L" />} size="sm" /></span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-400">Span <Var sym="L" /> (m)</label>
                <input type="number" step="0.5" value={beamSpan} onChange={(e) => setBeamSpan(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">Point Load <Var sym="P" /> (kN)</label>
                <input type="number" step="2" value={pointLoad} onChange={(e) => setPointLoad(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">Position <Var sym="a" /> (m)</label>
                <input type="number" step="0.5" value={loadPosA} onChange={(e) => setLoadPosA(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className={`p-3.5 rounded-xl border grid grid-cols-3 gap-2 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
              <div>
                <div className="text-[10px] text-slate-400">Left Support <Var sym="R" sub="A" /></div>
                <div className="text-sm font-bold font-mono text-emerald-500">{beamRes.Ra} kN</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Right Support <Var sym="R" sub="B" /></div>
                <div className="text-sm font-bold font-mono text-sky-400">{beamRes.Rb} kN</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Peak Moment <Var sym="M" sub="max" /></div>
                <div className="text-sm font-bold font-mono text-amber-400">{beamRes.Mmax} kN·m</div>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-6 p-3 rounded-xl border flex flex-col items-center ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <svg viewBox="0 0 260 175" className="w-full max-w-[320px] h-44">
              <line x1="30" y1="55" x2="230" y2="55" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
              <polygon
                points={`30,55 30,${beamRes.sfdTopY} ${beamRes.loadX},${beamRes.sfdTopY} ${beamRes.loadX},${beamRes.sfdBotY} 230,${beamRes.sfdBotY} 230,55`}
                fill="rgba(56, 189, 248, 0.2)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <text x="34" y="20" fontSize="9" fill="#38bdf8" fontFamily="monospace">SFD (+{beamRes.Ra} / -{beamRes.Rb} kN)</text>
              <line x1="30" y1="148" x2="230" y2="148" stroke="#64748b" strokeWidth="1" />
              <polygon
                points={`30,148 ${beamRes.loadX},${beamRes.bmdPeakY} 230,148`}
                fill="rgba(245, 158, 11, 0.22)"
                stroke="#f59e0b"
                strokeWidth="1.8"
              />
              <circle cx={beamRes.loadX} cy={beamRes.bmdPeakY} r="3.5" fill="#f59e0b" />
              <text x="34" y="102" fontSize="9" fill="#f59e0b" fontFamily="monospace">BMD (M_max = {beamRes.Mmax} kN·m)</text>
            </svg>
            <div className="text-[10px] font-mono text-slate-400">
              Simply Supported Beam • Top: Shear Force Diagram • Bottom: Bending Moment Diagram
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'psychro' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 flex items-center justify-center gap-4">
              <span><Var sym="ω" /> = 0.622 <Frac num={<Var sym="P" sub="v" />} den={<><Var sym="P" /> − <Var sym="P" sub="v" /></>} size="sm" /></span>
              <span className="text-slate-500">|</span>
              <span><Var sym="h" /> = 1.005<Var sym="T" /> + <Var sym="ω" />(2501 + 1.86<Var sym="T" />)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-400">Dry-Bulb Temp <Var sym="T" sub="db" /> (°C)</label>
                <input type="number" step="1" value={dbt} onChange={(e) => setDbt(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">Relative Humidity <Var sym="φ" /> (%)</label>
                <input type="number" min="1" max="100" step="5" value={rhPct} onChange={(e) => setRhPct(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className={`p-3.5 rounded-xl border grid grid-cols-2 sm:grid-cols-4 gap-2 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
              <div>
                <div className="text-[10px] text-slate-400">Humidity <Var sym="ω" /></div>
                <div className="text-sm font-bold font-mono text-emerald-500">{psychroRes.omegaG} g/kg</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Enthalpy <Var sym="h" /></div>
                <div className="text-sm font-bold font-mono text-cyan-400">{psychroRes.enthalpy} kJ/kg</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Dew Point <Var sym="T" sub="dp" /></div>
                <div className="text-sm font-bold font-mono text-amber-400">{psychroRes.dpt} °C</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Vapor <Var sym="P" sub="v" /></div>
                <div className="text-sm font-bold font-mono text-purple-400">{psychroRes.pv} kPa</div>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-6 p-3 rounded-xl border flex flex-col items-center ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <svg viewBox="0 0 280 175" className="w-full max-w-[330px] h-44">
              <line x1="35" y1="152" x2="255" y2="152" stroke="#64748b" strokeWidth="1.2" />
              <line x1="255" y1="20" x2="255" y2="152" stroke="#64748b" strokeWidth="1.2" />
              <path d="M 35 145 Q 155 128 235 22" fill="none" stroke="#10b981" strokeWidth="2" />
              <path d="M 35 148 Q 165 138 248 75" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,2" />
              <line x1={psychroRes.ptX} y1={psychroRes.ptY} x2={psychroRes.ptX} y2="152" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2,2" />
              <line x1={psychroRes.ptX} y1={psychroRes.ptY} x2="255" y2={psychroRes.ptY} stroke="#a855f7" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx={psychroRes.ptX} cy={psychroRes.ptY} r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
            <div className="text-[10px] font-mono text-slate-400">
              Psychrometric Chart (101.325 kPa) • Green: 100% RH Saturation Curve • Dot: State ({dbt}°C, {rhPct}%)
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'reynolds' && (
        <div className="space-y-3">
          <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 flex flex-wrap items-center justify-center gap-4">
            <span>
              <Var sym="Re" /> = <Frac num={<><Var sym="ρ" /><Var sym="V" /><Var sym="D" /></>} den={<Var sym="μ" />} size="sm" />
            </span>
            <span className="text-slate-500">|</span>
            <span>
              <Var sym="h" sub="f" /> = <Frac num={<><Var sym="f" /><Var sym="L" /><Var sym="V" sup="2" /></>} den={<>2<Var sym="g" /><Var sym="D" /></>} size="sm" />
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className="text-[11px] font-medium text-slate-400">Density <Var sym="ρ" /> (kg/m³)</label>
              <input type="number" value={rho} onChange={(e) => setRho(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Velocity <Var sym="V" /> (m/s)</label>
              <input type="number" step="0.1" value={vel} onChange={(e) => setVel(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Diameter <Var sym="D" /> (m)</label>
              <input type="number" step="0.01" value={dia} onChange={(e) => setDia(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Viscosity <Var sym="μ" /> (Pa·s)</label>
              <input type="number" step="0.0001" value={mu} onChange={(e) => setMu(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Length <Var sym="L" /> (m)</label>
              <input type="number" value={pipeLen} onChange={(e) => setPipeLen(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div className={`p-3.5 rounded-xl border grid grid-cols-2 sm:grid-cols-4 gap-3 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
            <div>
              <div className="text-[11px] text-slate-400">Reynolds Number (<Var sym="Re" />)</div>
              <div className="text-base font-bold font-mono text-emerald-500">{reynoldsRes.Re}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Flow Regime</div>
              <div className="text-xs font-bold mt-1 text-sky-400">{reynoldsRes.regime}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Darcy Friction (<Var sym="f" />)</div>
              <div className="text-base font-bold font-mono text-amber-400">{reynoldsRes.f}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Head Loss (<Var sym="h" sub="f" />)</div>
              <div className="text-base font-bold font-mono text-rose-400">{reynoldsRes.hf} m</div>
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'cycles' && (
        <div className="space-y-3">
          <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 flex flex-wrap items-center justify-center gap-4">
            <span>
              <Var sym="η" sub="Otto" /> = 1 − <Frac num="1" den={<Var sym="r" sup={<><Var sym="γ" /> − 1</>} />} size="sm" />
            </span>
            <span className="text-slate-500">|</span>
            <span>
              <Var sym="η" sub="Diesel" /> = 1 − <Frac num="1" den={<Var sym="r" sup={<><Var sym="γ" /> − 1</>} />} size="sm" />[<Frac num={<><Var sym="r" sub="c" sup={<Var sym="γ" />} /> − 1</>} den={<><Var sym="γ" />(<Var sym="r" sub="c" /> − 1)</>} size="sm" />]
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-medium text-slate-400">Compression Ratio (<Var sym="r" />)</label>
              <input type="number" step="0.5" value={compRatio} onChange={(e) => setCompRatio(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Cut-off Ratio (<Var sym="r" sub="c" /> for Diesel)</label>
              <input type="number" step="0.1" value={cutoffRatio} onChange={(e) => setCutoffRatio(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400">Adiabatic Index (<Var sym="γ" />)</label>
              <input type="number" step="0.05" value={gamma} onChange={(e) => setGamma(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div className={`p-3.5 rounded-xl border grid grid-cols-2 gap-3 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
            <div>
              <div className="text-[11px] text-slate-400">Air-Standard Otto Efficiency</div>
              <div className="text-lg font-bold font-mono text-emerald-500">{cycleRes.etaOtto}%</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Air-Standard Diesel Efficiency</div>
              <div className="text-lg font-bold font-mono text-cyan-400">{cycleRes.etaDiesel}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 7. DRAGGABLE TCS iON VIRTUAL SCIENTIFIC CALCULATOR
// ============================================================================
const VirtualCalculator = ({ isOpen, onClose, darkMode }) => {
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState(0);
  const [degMode, setDegMode] = useState(true);
  const [history, setHistory] = useState([]);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current.dragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      setPos({
        x: dragRef.current.origX + (clientX - dragRef.current.startX),
        y: dragRef.current.origY + (clientY - dragRef.current.startY)
      });
    };
    const onUp = () => {
      dragRef.current.dragging = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  if (!isOpen) return null;

  const startDrag = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragRef.current = { dragging: true, startX: clientX, startY: clientY, origX: pos.x, origY: pos.y };
  };

  const appendVal = (val) => {
    setDisplay((prev) => (prev === '0' || prev === 'Error' ? String(val) : prev + val));
  };

  const applyUnary = (fnName) => {
    try {
      const val = parseFloat(display);
      if (isNaN(val)) return;
      const rad = degMode ? (val * Math.PI) / 180 : val;
      let res = val;
      let expr = `${fnName}(${val})`;
      switch (fnName) {
        case 'sin': res = Math.sin(rad); break;
        case 'cos': res = Math.cos(rad); break;
        case 'tan': res = Math.tan(rad); break;
        case 'asin': res = degMode ? (Math.asin(val) * 180) / Math.PI : Math.asin(val); break;
        case 'acos': res = degMode ? (Math.acos(val) * 180) / Math.PI : Math.acos(val); break;
        case 'atan': res = degMode ? (Math.atan(val) * 180) / Math.PI : Math.atan(val); break;
        case 'ln': res = Math.log(val); break;
        case 'log10': res = Math.log10(val); break;
        case 'exp': res = Math.exp(val); expr = `e^(${val})`; break;
        case 'sqrt': res = Math.sqrt(val); expr = `√(${val})`; break;
        case 'sq': res = val * val; expr = `(${val})²`; break;
        case 'inv': res = 1 / val; expr = `1/(${val})`; break;
        case 'fact': {
          const n = Math.floor(Math.abs(val));
          let f = 1;
          for (let i = 2; i <= Math.min(n, 170); i++) f *= i;
          res = f;
          expr = `${n}!`;
          break;
        }
        default: break;
      }
      const formatted = Number.isFinite(res) ? String(Number(res.toPrecision(10))) : 'Error';
      setDisplay(formatted);
      if (formatted !== 'Error') {
        setHistory((h) => [`${expr} = ${formatted}`, ...h.slice(0, 3)]);
      }
    } catch {
      setDisplay('Error');
    }
  };

  const evaluateExpr = () => {
    try {
      const sanitized = display
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, String(Math.PI))
        .replace(/\^/g, '**');
      if (/[^0-9+\-*/().eE\s]/.test(sanitized)) {
        setDisplay('Error');
        return;
      }
      const res = Function(`"use strict"; return (${sanitized})`)();
      const formatted = Number.isFinite(res) ? String(Number(res.toPrecision(10))) : 'Error';
      if (formatted !== 'Error') {
        setHistory((h) => [`${display} = ${formatted}`, ...h.slice(0, 3)]);
      }
      setDisplay(formatted);
    } catch {
      setDisplay('Error');
    }
  };

  const sciButtons = [
    { label: 'sin', action: () => applyUnary('sin') },
    { label: 'cos', action: () => applyUnary('cos') },
    { label: 'tan', action: () => applyUnary('tan') },
    { label: 'ln', action: () => applyUnary('ln') },
    { label: 'log', action: () => applyUnary('log10') },
    { label: 'sin⁻¹', action: () => applyUnary('asin') },
    { label: 'cos⁻¹', action: () => applyUnary('acos') },
    { label: 'tan⁻¹', action: () => applyUnary('atan') },
    { label: 'eˣ', action: () => applyUnary('exp') },
    { label: 'xʸ', action: () => appendVal('^') },
    { label: '√x', action: () => applyUnary('sqrt') },
    { label: 'x²', action: () => applyUnary('sq') },
    { label: '1/x', action: () => applyUnary('inv') },
    { label: 'n!', action: () => applyUnary('fact') },
    { label: 'π', action: () => appendVal('π') },
    { label: 'MC', action: () => setMemory(0), cls: 'text-amber-400' },
    { label: 'MR', action: () => setDisplay(String(memory)), cls: 'text-amber-400' },
    { label: 'M+', action: () => setMemory((m) => m + (parseFloat(display) || 0)), cls: 'text-amber-400' },
    { label: '(', action: () => appendVal('(') },
    { label: ')', action: () => appendVal(')') }
  ];

  return (
    <div
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className={`fixed bottom-4 right-4 z-50 w-80 sm:w-96 rounded-2xl border shadow-2xl overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
      }`}
    >
      <div
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        className="px-4 py-2.5 bg-slate-800 text-white flex items-center justify-between cursor-move select-none"
      >
        <div className="flex items-center gap-2 text-xs font-bold">
          <GripHorizontal className="w-4 h-4 text-slate-400" />
          <Calculator className="w-4 h-4 text-emerald-400" />
          <span>GATE Virtual Scientific Calculator</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDegMode((d) => !d);
            }}
            className="px-2 py-0.5 rounded bg-emerald-600 text-[10px] font-mono font-bold"
          >
            {degMode ? 'DEG' : 'RAD'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="p-1 rounded hover:bg-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 space-y-2.5">
        {history.length > 0 && (
          <div className="px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 space-y-0.5 max-h-14 overflow-y-auto">
            {history.map((item, idx) => (
              <div key={idx} className="truncate">{item}</div>
            ))}
          </div>
        )}
        <div className="px-3 py-2.5 rounded-xl bg-slate-950 text-emerald-400 font-mono text-right text-lg font-bold border border-slate-800 overflow-x-auto tabular-nums">
          {display}
        </div>
        <div className="grid grid-cols-5 gap-1.5 text-xs font-mono">
          {sciButtons.map((b) => (
            <button
              key={b.label}
              onClick={b.action}
              className={`py-1.5 rounded-lg font-semibold transition-colors ${b.cls || ''} ${
                darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1.5 text-xs font-mono font-bold tabular-nums">
          {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+'].map((k) => (
            <button
              key={k}
              onClick={() => (k === '=' ? evaluateExpr() : appendVal(k))}
              className={`py-2 rounded-lg transition-colors ${
                k === '='
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : ['÷', '×', '-', '+'].includes(k)
                  ? 'bg-sky-600/20 text-sky-400 hover:bg-sky-600/30'
                  : darkMode
                  ? 'bg-slate-800 hover:bg-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {k}
            </button>
          ))}
          <button
            onClick={() => setDisplay('0')}
            className="col-span-2 py-2 rounded-lg bg-rose-600/20 text-rose-400 hover:bg-rose-600/30"
          >
            AC (Clear)
          </button>
          <button
            onClick={() => setDisplay((p) => (p.length > 1 ? p.slice(0, -1) : '0'))}
            className="col-span-2 py-2 rounded-lg bg-amber-600/20 text-amber-400 hover:bg-amber-600/30"
          >
            ⌫ Backspace
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_dark_mode');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });
  const [activeExamId, setActiveExamId] = useState('GATE_ME');
  const [activeTab, setActiveTab] = useState('hub');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('ALL');
  const [calcOpen, setCalcOpen] = useState(false);
  const [copiedFormulaId, setCopiedFormulaId] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    SEC_1: true,
    SEC_2: true,
    SEC_3: true,
    SEC_4: true
  });
  const [expandedMicroLessons, setExpandedMicroLessons] = useState({
    'FM-2': true,
    'SM-1': true
  });

  // 3-State Mastery Tracker: 'NOT_STARTED' | 'LEARNING' | 'MASTERED'
  const [topicMastery, setTopicMastery] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_topic_mastery_v2');
      if (saved) return JSON.parse(saved);
      const legacy = localStorage.getItem('engigov_completed_topics');
      if (legacy) {
        const arr = JSON.parse(legacy);
        const mapped = {};
        arr.forEach((id) => {
          mapped[id] = 'MASTERED';
        });
        return mapped;
      }
      return { 'FM-1': 'MASTERED', 'TH-1': 'MASTERED', 'SM-1': 'LEARNING' };
    } catch {
      return {};
    }
  });

  // Custom Imported Questions State
  const [customQuestions, setCustomQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_custom_questions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState('');

  // Bookmarked Questions State
  const [bookmarkedQs, setBookmarkedQs] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_bookmarked_qs');
      return saved ? JSON.parse(saved) : ['FM2', 'SM3'];
    } catch {
      return [];
    }
  });

  // SM-2 Spaced-Repetition Review Queue State: { [qId]: { dueAt, intervalDays, reps, ease, lapses } }
  const [reviewQueue, setReviewQueue] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_review_queue');
      return saved
        ? JSON.parse(saved)
        : {
            FM2: { dueAt: Date.now() - 3600000, intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 },
            TH1: { dueAt: Date.now() - 3600000, intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 },
            SM1: { dueAt: Date.now() - 3600000, intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 }
          };
    } catch {
      return {};
    }
  });

  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return localStorage.getItem('engigov_onboarding_done') !== 'true';
    } catch {
      return false;
    }
  });
  const [onboardingStep, setOnboardingStep] = useState(0);

  // Mock History & Resume State
  const [mockHistory, setMockHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_mock_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedActiveSession, setSavedActiveSession] = useState(() => {
    try {
      const saved = localStorage.getItem('engigov_active_cbt_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('engigov_dark_mode', JSON.stringify(darkMode));
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('engigov_topic_mastery_v2', JSON.stringify(topicMastery));
    } catch {}
  }, [topicMastery]);

  useEffect(() => {
    try {
      localStorage.setItem('engigov_bookmarked_qs', JSON.stringify(bookmarkedQs));
    } catch {}
  }, [bookmarkedQs]);

  useEffect(() => {
    try {
      localStorage.setItem('engigov_review_queue', JSON.stringify(reviewQueue));
    } catch {}
  }, [reviewQueue]);

  useEffect(() => {
    try {
      localStorage.setItem('engigov_custom_questions', JSON.stringify(customQuestions));
    } catch {}
  }, [customQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem('engigov_mock_history', JSON.stringify(mockHistory));
    } catch {}
  }, [mockHistory]);

  const allQuestions = useMemo(() => [...QUESTION_BANK, ...customQuestions], [customQuestions]);

  // Practice Mode State
  const [practiceSubject, setPracticeSubject] = useState('ALL');
  const [practiceTypeFilter, setPracticeTypeFilter] = useState('ALL');
  const [practiceAnswers, setPracticeAnswers] = useState({});
  const [revealedSolutions, setRevealedSolutions] = useState({});

  // CBT Mock Engine State
  const [cbtPhase, setCbtPhase] = useState('setup'); // 'setup' | 'running' | 'result'
  const [cbtMode, setCbtMode] = useState('full_gate_sim'); // 'full_gate_sim' | 'full_gate_style' | 'quick_10' | 'nat_drill'
  const [cbtSectionFilter, setCbtSectionFilter] = useState('ALL');
  const [cbtQuestions, setCbtQuestions] = useState([]);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [cbtResponses, setCbtResponses] = useState({});
  const [cbtStatuses, setCbtStatuses] = useState({});
  const [timeLeftSec, setTimeLeftSec] = useState(180 * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [cbtResult, setCbtResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState('ALL'); // 'ALL' | 'INCORRECT' | 'UNATTEMPTED' | 'MARKED'

  const currentExam = EXAM_PROFILES[activeExamId];

  // Syllabus Mastery Statistics
  const syllabusStats = useMemo(() => {
    let total = 0;
    let mastered = 0;
    let learning = 0;
    const highYieldTargets = [];

    GATE_SYLLABUS.forEach((sec) => {
      sec.subjects.forEach((sub) => {
        sub.topics.forEach((t) => {
          total += 1;
          const st = topicMastery[t.id] || 'NOT_STARTED';
          if (st === 'MASTERED') mastered += 1;
          else if (st === 'LEARNING') learning += 1;
          if (t.highYield && st !== 'MASTERED' && highYieldTargets.length < 4) {
            highYieldTargets.push({ ...t, subjectName: sub.name });
          }
        });
      });
    });

    const pct = total > 0 ? Math.round(((mastered + learning * 0.5) / total) * 100) : 0;
    return { total, mastered, learning, pct, highYieldTargets };
  }, [topicMastery]);

  const cycleTopicMastery = (topicId) => {
    setTopicMastery((prev) => {
      const cur = prev[topicId] || 'NOT_STARTED';
      const next = cur === 'NOT_STARTED' ? 'LEARNING' : cur === 'LEARNING' ? 'MASTERED' : 'NOT_STARTED';
      return { ...prev, [topicId]: next };
    });
  };

  const toggleBookmark = useCallback((qId) => {
    setBookmarkedQs((prev) => {
      const exists = prev.includes(qId);
      if (!exists) {
        setReviewQueue((rq) =>
          rq[qId] ? rq : { ...rq, [qId]: { dueAt: Date.now(), intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 } }
        );
      }
      return exists ? prev.filter((id) => id !== qId) : [...prev, qId];
    });
  }, []);

  const recordSpacedReview = useCallback((qId, isWrongOrReset = false, rating = 'GOOD') => {
    const dayMs = 24 * 60 * 60 * 1000;
    setReviewQueue((prev) => {
      const cur = prev[qId] || { dueAt: Date.now(), intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 };
      let ease = cur.ease || 2.5;
      let lapses = cur.lapses || 0;

      if (isWrongOrReset || rating === 'AGAIN') {
        ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
        return {
          ...prev,
          [qId]: { dueAt: Date.now(), intervalDays: 1, reps: 0, ease, lapses: lapses + 1 }
        };
      }

      if (rating === 'HARD') ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
      if (rating === 'EASY') ease = Number((ease + 0.15).toFixed(2));

      let nextDays = 1;
      if (cur.reps === 0) nextDays = rating === 'EASY' ? 4 : 1;
      else if (cur.reps === 1) nextDays = rating === 'HARD' ? 3 : rating === 'EASY' ? 8 : 6;
      else {
        const mult = rating === 'HARD' ? 1.2 : rating === 'EASY' ? ease * 1.3 : ease;
        nextDays = Math.max(1, Math.round((cur.intervalDays || 1) * mult));
      }

      return {
        ...prev,
        [qId]: { dueAt: Date.now() + nextDays * dayMs, intervalDays: nextDays, reps: cur.reps + 1, ease, lapses }
      };
    });
  }, []);

  const handleCopyFormula = (f) => {
    const text = f.plainCopy || f.title;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedFormulaId(f.id);
    setTimeout(() => setCopiedFormulaId(null), 1800);
  };

  const handleImportJsonBatch = () => {
    try {
      const parsed = JSON.parse(importText);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.questions) ? parsed.questions : [];
      if (arr.length === 0) {
        setImportStatus('Error: Paste a valid JSON array of questions or { "questions": [...] }.');
        return;
      }
      const existingIds = new Set(allQuestions.map((q) => q.id));
      const normalized = arr.map((item, i) => {
        let id = item.id || `IMP-${Date.now()}-${i + 1}`;
        if (existingIds.has(id)) id = `${id}-${i + 1}`;
        existingIds.add(id);
        return {
          id,
          section: item.section || 'Technical Core',
          subject: item.subject || 'Thermodynamics',
          examRelevance: Array.isArray(item.examRelevance) ? item.examRelevance : ['GATE_ME'],
          type: item.type === 'MSQ' || item.type === 'NAT' ? item.type : 'MCQ',
          marks: Number(item.marks) === 1 ? 1 : 2,
          negative: item.type === 'MSQ' || item.type === 'NAT' ? 0 : Number(item.marks) === 1 ? 0.33 : 0.67,
          difficulty: item.difficulty || 'Medium',
          question: String(item.question || 'Imported Question'),
          options: item.options || ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: item.correctAnswer !== undefined ? item.correctAnswer : 0,
          tolerance: Number(item.tolerance) || 0.05,
          unit: item.unit || '',
          solution: String(item.solution || 'Solution provided in imported dataset.')
        };
      });
      setCustomQuestions((prev) => [...prev, ...normalized]);
      setImportStatus(`Imported ${normalized.length} questions successfully!`);
      setImportText('');
      setTimeout(() => {
        setShowImportModal(false);
        setImportStatus('');
      }, 1000);
    } catch {
      setImportStatus('Invalid JSON format. Please check syntax.');
    }
  };

  const handleExportProgressBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      topicMastery,
      bookmarkedQs,
      reviewQueue,
      mockHistory,
      customQuestions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `engigov-me-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const dueReviewQuestions = useMemo(() => {
    const now = Date.now();
    return allQuestions.filter((q) => reviewQueue[q.id] && reviewQueue[q.id].dueAt <= now);
  }, [allQuestions, reviewQueue]);

  const sm2Stats = useMemo(() => {
    const entries = Object.values(reviewQueue);
    const total = entries.length;
    const mature = entries.filter((e) => (e.intervalDays || 0) >= 6).length;
    const leeches = entries.filter((e) => (e.lapses || 0) >= 3).length;
    const avgEase = total > 0 ? (entries.reduce((acc, e) => acc + (e.ease || 2.5), 0) / total).toFixed(2) : '2.50';
    return { total, mature, leeches, avgEase };
  }, [reviewQueue]);

  // Filtered Practice Questions
  const filteredPracticeQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (practiceSubject === 'BOOKMARKED' && !bookmarkedQs.includes(q.id)) return false;
      if (practiceSubject !== 'ALL' && practiceSubject !== 'BOOKMARKED' && q.subject !== practiceSubject) return false;
      if (practiceTypeFilter !== 'ALL' && q.type !== practiceTypeFilter) return false;
      if (searchQuery.trim() !== '') {
        const s = searchQuery.toLowerCase();
        return q.question.toLowerCase().includes(s) || q.subject.toLowerCase().includes(s);
      }
      return true;
    });
  }, [allQuestions, practiceSubject, practiceTypeFilter, searchQuery, bookmarkedQs]);

  // Filtered Formulas
  const filteredFormulas = useMemo(() => {
    return FORMULA_VAULT.filter((f) => {
      if (selectedSubjectFilter !== 'ALL' && f.subject !== selectedSubjectFilter) return false;
      if (searchQuery.trim() !== '') {
        const s = searchQuery.toLowerCase();
        return (
          f.title.toLowerCase().includes(s) ||
          f.subject.toLowerCase().includes(s) ||
          f.topic.toLowerCase().includes(s) ||
          (f.plainCopy || '').toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [selectedSubjectFilter, searchQuery]);

  // Start CBT Mock Test
  const startCbtMock = (mode) => {
    let pool = [...allQuestions];
    if (mode === 'nat_drill') {
      pool = pool.filter((q) => q.type === 'NAT');
    } else if (mode === 'quick_10') {
      pool = pool.slice(0, 10);
    } else if (mode === 'full_gate_sim') {
      const gaPool = allQuestions.filter((q) => q.section === 'General Aptitude');
      const techPool = allQuestions.filter((q) => q.section !== 'General Aptitude');
      const expanded = [];
      for (let i = 0; i < 10; i++) {
        const base = gaPool[i % gaPool.length];
        expanded.push({ ...base, id: `${base.id}-S${i + 1}`, marks: i < 5 ? 1 : 2, negative: base.type === 'MCQ' ? (i < 5 ? 0.33 : 0.67) : 0 });
      }
      for (let i = 0; i < 55; i++) {
        const base = techPool[i % techPool.length];
        expanded.push({ ...base, id: `${base.id}-S${i + 11}`, marks: i < 25 ? 1 : 2, negative: base.type === 'MCQ' ? (i < 25 ? 0.33 : 0.67) : 0 });
      }
      pool = expanded;
    }

    const initStatuses = {};
    pool.forEach((q, idx) => {
      initStatuses[q.id] = idx === 0 ? 'not_answered' : 'not_visited';
    });

    const duration = mode === 'quick_10' ? 25 * 60 : mode === 'nat_drill' ? 45 * 60 : 180 * 60;
    setCbtMode(mode);
    setCbtSectionFilter('ALL');
    setCbtQuestions(pool);
    setCurrentQIdx(0);
    setCbtResponses({});
    setCbtStatuses(initStatuses);
    setTimeLeftSec(duration);
    setCbtResult(null);
    setReviewFilter('ALL');
    setCbtPhase('running');
  };

  const resumeSavedCbt = () => {
    if (!savedActiveSession) return;
    setCbtMode(savedActiveSession.cbtMode);
    setCbtQuestions(savedActiveSession.cbtQuestions);
    setCurrentQIdx(savedActiveSession.currentQIdx || 0);
    setCbtResponses(savedActiveSession.cbtResponses || {});
    setCbtStatuses(savedActiveSession.cbtStatuses || {});
    setTimeLeftSec(savedActiveSession.timeLeftSec || 45 * 60);
    setCbtSectionFilter('ALL');
    setCbtPhase('running');
  };

  // Persist in-progress CBT test for seamless resume
  useEffect(() => {
    if (cbtPhase === 'running' && cbtQuestions.length > 0) {
      const snapshot = { cbtMode, cbtQuestions, currentQIdx, cbtResponses, cbtStatuses, timeLeftSec };
      setSavedActiveSession(snapshot);
      try {
        localStorage.setItem('engigov_active_cbt_session', JSON.stringify(snapshot));
      } catch {}
    }
  }, [cbtPhase, cbtMode, cbtQuestions, currentQIdx, cbtResponses, cbtStatuses, timeLeftSec]);

  const evaluateSingleQuestion = useCallback((q, ans) => {
    const hasAnswer =
      ans !== undefined &&
      ans !== '' &&
      !(Array.isArray(ans) && ans.length === 0);

    if (!hasAnswer) return { status: 'unattempted', delta: 0, isCorrect: false };

    let isCorrect = false;
    if (q.type === 'MCQ') {
      isCorrect = Number(ans) === q.correctAnswer;
    } else if (q.type === 'MSQ') {
      const sortedUser = [...ans].sort().join(',');
      const sortedCorrect = [...q.correctAnswer].sort().join(',');
      isCorrect = sortedUser === sortedCorrect;
    } else if (q.type === 'NAT') {
      const numUser = parseFloat(String(ans).trim());
      const numTarget = parseFloat(q.correctAnswer);
      const tol = q.tolerance ?? 0.05;
      isCorrect = !isNaN(numUser) && Math.abs(numUser - numTarget) <= tol;
    }

    if (isCorrect) return { status: 'correct', delta: q.marks, isCorrect: true };
    return { status: 'incorrect', delta: -q.negative, isCorrect: false };
  }, []);

  const submitCbtMock = useCallback(() => {
    let score = 0;
    let maxScore = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    const subjectBreakdown = {};

    const detailed = cbtQuestions.map((q) => {
      maxScore += q.marks;
      if (!subjectBreakdown[q.subject]) {
        subjectBreakdown[q.subject] = { total: 0, correct: 0, score: 0, max: 0 };
      }
      subjectBreakdown[q.subject].total += 1;
      subjectBreakdown[q.subject].max += q.marks;

      const ans = cbtResponses[q.id];
      const evalRes = evaluateSingleQuestion(q, ans);
      score += evalRes.delta;
      subjectBreakdown[q.subject].score += evalRes.delta;

      if (evalRes.status === 'unattempted') unattemptedCount += 1;
      else if (evalRes.isCorrect) {
        correctCount += 1;
        subjectBreakdown[q.subject].correct += 1;
      } else {
        incorrectCount += 1;
        const baseId = String(q.id).split('-S')[0];
        recordSpacedReview(baseId, true);
      }

      return { ...q, userAns: ans, status: evalRes.status, delta: evalRes.delta };
    });

    const attempted = correctCount + incorrectCount;
    const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const finalScore = Number(score.toFixed(2));
    const resultObj = {
      score: finalScore,
      maxScore,
      correctCount,
      incorrectCount,
      unattemptedCount,
      accuracy,
      subjectBreakdown,
      detailed
    };

    setCbtResult(resultObj);
    setCbtPhase('result');
    setShowSubmitConfirm(false);
    setSavedActiveSession(null);
    try {
      localStorage.removeItem('engigov_active_cbt_session');
    } catch {}

    setMockHistory((prev) => [
      {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        exam: activeExamId,
        mode: cbtMode,
        score: finalScore,
        maxScore,
        accuracy
      },
      ...prev.slice(0, 9)
    ]);
  }, [cbtQuestions, cbtResponses, evaluateSingleQuestion, activeExamId, cbtMode, recordSpacedReview]);

  // CBT Countdown Timer
  useEffect(() => {
    if (cbtPhase !== 'running') return;
    const timer = setInterval(() => {
      setTimeLeftSec((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitCbtMock();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cbtPhase, submitCbtMock]);

  const formatTimer = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const navigateToQuestion = useCallback(
    (newIdx) => {
      if (newIdx < 0 || newIdx >= cbtQuestions.length) return;
      const targetQ = cbtQuestions[newIdx];
      setCbtStatuses((prev) => ({
        ...prev,
        [targetQ.id]: prev[targetQ.id] === 'not_visited' ? 'not_answered' : prev[targetQ.id]
      }));
      setCurrentQIdx(newIdx);
    },
    [cbtQuestions]
  );

  // Keyboard shortcuts during CBT Mock Test
  useEffect(() => {
    if (cbtPhase !== 'running') return;
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') navigateToQuestion(currentQIdx + 1);
      else if (e.key === 'ArrowLeft') navigateToQuestion(currentQIdx - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cbtPhase, currentQIdx, navigateToQuestion]);

  const handleSaveAndNext = () => {
    const curQ = cbtQuestions[currentQIdx];
    const ans = cbtResponses[curQ.id];
    const hasAns = ans !== undefined && ans !== '' && !(Array.isArray(ans) && ans.length === 0);
    setCbtStatuses((prev) => ({
      ...prev,
      [curQ.id]: hasAns ? 'answered' : 'not_answered'
    }));
    navigateToQuestion(currentQIdx + 1 < cbtQuestions.length ? currentQIdx + 1 : 0);
  };

  const handleMarkForReviewAndNext = () => {
    const curQ = cbtQuestions[currentQIdx];
    const ans = cbtResponses[curQ.id];
    const hasAns = ans !== undefined && ans !== '' && !(Array.isArray(ans) && ans.length === 0);
    setCbtStatuses((prev) => ({
      ...prev,
      [curQ.id]: hasAns ? 'answered_marked' : 'marked'
    }));
    navigateToQuestion(currentQIdx + 1 < cbtQuestions.length ? currentQIdx + 1 : 0);
  };

  const handleJumpNextMarked = () => {
    for (let offset = 1; offset <= cbtQuestions.length; offset++) {
      const idx = (currentQIdx + offset) % cbtQuestions.length;
      const st = cbtStatuses[cbtQuestions[idx].id];
      if (st === 'marked' || st === 'answered_marked') {
        navigateToQuestion(idx);
        return;
      }
    }
  };

  const handleClearResponse = () => {
    const curQ = cbtQuestions[currentQIdx];
    setCbtResponses((prev) => {
      const copy = { ...prev };
      delete copy[curQ.id];
      return copy;
    });
    setCbtStatuses((prev) => ({
      ...prev,
      [curQ.id]: 'not_answered'
    }));
  };

  const jumpToRelatedFormulaQuestion = (subjectName) => {
    setPracticeSubject(subjectName);
    setPracticeTypeFilter('ALL');
    setActiveTab('practice');
  };

  // Theme Classes
  const pageBg = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const subCardBg = darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${pageBg}`}>
      {/* ===================================================================== */}
      {/* TOP NAVIGATION & EXAM HUB SWITCHER                                    */}
      {/* ===================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md ${
          darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-lg">
                  EngiGov<span className="text-emerald-500">.ME</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  GATE • ESE • ISRO • PSU
                </span>
              </div>
              <p className={`text-xs ${mutedText}`}>Mechanical & Competitive Engineering Command Center</p>
            </div>
          </div>

          {/* Global Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCalcOpen((o) => !o)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                calcOpen
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : darkMode
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500'
                  : 'bg-slate-100 border-slate-300 text-slate-800 hover:border-emerald-600'
              }`}
            >
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Virtual Calc</span>
            </button>

            <button
              onClick={() => setShowImportModal(true)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 text-cyan-400 hover:border-cyan-500'
                  : 'bg-slate-100 border-slate-300 text-cyan-700 hover:border-cyan-600'
              }`}
              title="Import JSON Question Batch or Progress Backup"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden md:inline">Import</span>
            </button>

            <button
              onClick={handleExportProgressBackup}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500'
                  : 'bg-slate-100 border-slate-300 text-slate-800 hover:border-emerald-600'
              }`}
              title="Download JSON Backup of Syllabus Mastery, SM-2 Queue & Mocks"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span className="hidden md:inline">Backup</span>
            </button>

            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Instant Exam Switcher Bar */}
        <div className={`border-t ${darkMode ? 'border-slate-800/80 bg-slate-900/60' : 'border-slate-200 bg-slate-100/70'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className={`text-[11px] font-bold uppercase tracking-wider shrink-0 mr-1 ${mutedText}`}>
              Target Exam:
            </span>
            {Object.values(EXAM_PROFILES).map((ex) => {
              const isSelected = activeExamId === ex.id;
              return (
                <button
                  key={ex.id}
                  onClick={() => setActiveExamId(ex.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all border ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                      : darkMode
                      ? 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {ex.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* MAIN CONTAINER                                                        */}
      {/* ===================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* PRIMARY NAVIGATION TABS + SEARCH */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'hub', label: 'Exam Hub & Comparator', icon: BarChart3 },
              { id: 'syllabus', label: 'Syllabus & Micro-Lessons', icon: BookOpen },
              { id: 'formulas', label: 'Formula Vault & Solvers', icon: Flame },
              { id: 'practice', label: 'Practice Bank', icon: Layers },
              { id: 'review', label: `Smart Review (${dueReviewQuestions.length})`, icon: Brain },
              { id: 'mock', label: 'CBT Mock Engine', icon: Play }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search syllabus, formulas, MCQs..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-emerald-500 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500'
                  : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>
        </div>

        {/* =================================================================== */}
        {/* TAB 1: EXAM HUB & CROSS-EXAM COMPARATOR                             */}
        {/* =================================================================== */}
        {activeTab === 'hub' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Exam Blueprint Card */}
              <div className={`lg:col-span-2 rounded-2xl border p-6 shadow-sm space-y-5 tabular-nums ${cardBg}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold border ${currentExam.badgeBg}`}>
                        {currentExam.authority}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">• {currentExam.lastUpdated}</span>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">{currentExam.fullName}</h1>
                    <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>{currentExam.mode}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('mock');
                      setCbtPhase('setup');
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all"
                  >
                    <Play className="w-4 h-4" /> Launch {currentExam.shortName} CBT Mock
                  </button>
                </div>

                {/* 4 Key Metadata Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className={`p-3 rounded-xl border ${subCardBg}`}>
                    <div className={`text-[11px] ${mutedText}`}>Total Marks</div>
                    <div className="text-lg font-extrabold font-mono text-emerald-500">{currentExam.totalMarks}</div>
                  </div>
                  <div className={`p-3 rounded-xl border ${subCardBg}`}>
                    <div className={`text-[11px] ${mutedText}`}>Questions</div>
                    <div className="text-lg font-extrabold font-mono">{currentExam.totalQuestions}</div>
                  </div>
                  <div className={`p-3 rounded-xl border col-span-2 ${subCardBg}`}>
                    <div className={`text-[11px] ${mutedText}`}>Calculator Policy</div>
                    <div className="text-xs font-bold mt-1 leading-snug">{currentExam.calculatorPolicy}</div>
                  </div>
                </div>

                {/* Weightage Distribution Bars */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Sectional Weightage Breakdown
                    </h3>
                    <span className="text-xs font-mono text-emerald-400">{currentExam.questionTypes}</span>
                  </div>
                  <div className="space-y-2.5">
                    {currentExam.weightage.map((w) => (
                      <div key={w.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{w.label}</span>
                          <span className="font-mono text-slate-400">
                            {w.marks} ({w.pct}%)
                          </span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                          <div className={`h-full rounded-full ${w.color}`} style={{ width: `${w.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strategy Tip */}
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <span className="font-bold text-amber-400">Ranker Strategy for {currentExam.shortName}: </span>
                    <span className={darkMode ? 'text-slate-200' : 'text-slate-800'}>{currentExam.strategyTip}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Cutoffs & Readiness Card */}
              <div className="space-y-6 tabular-nums">
                {/* Readiness Tracker */}
                <div className={`rounded-2xl border p-5 shadow-sm space-y-4 ${cardBg}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Target className="w-4 h-4" /> GATE ME Readiness
                    </span>
                    <span className="text-xl font-extrabold font-mono text-emerald-500">{syllabusStats.pct}%</span>
                  </div>
                  <div className={`w-full h-2.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                      style={{ width: `${syllabusStats.pct}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className={`p-2 rounded-lg border ${subCardBg}`}>
                      <div className="font-bold font-mono text-emerald-500">{syllabusStats.mastered}</div>
                      <div className={`text-[10px] ${mutedText}`}>Mastered</div>
                    </div>
                    <div className={`p-2 rounded-lg border ${subCardBg}`}>
                      <div className="font-bold font-mono text-amber-400">{syllabusStats.learning}</div>
                      <div className={`text-[10px] ${mutedText}`}>In Progress</div>
                    </div>
                    <div className={`p-2 rounded-lg border ${subCardBg}`}>
                      <div className="font-bold font-mono text-sky-400">{bookmarkedQs.length}</div>
                      <div className={`text-[10px] ${mutedText}`}>Bookmarked</div>
                    </div>
                  </div>
                  {savedActiveSession && (
                    <button
                      onClick={() => {
                        setActiveTab('mock');
                        resumeSavedCbt();
                      }}
                      className="w-full py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-amber-500/30"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Resume Saved CBT Test
                    </button>
                  )}
                </div>

                {/* Historical Cutoff Benchmarks */}
                <div className={`rounded-2xl border p-5 shadow-sm space-y-3 ${cardBg}`}>
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" /> {currentExam.shortName} Cutoff Benchmarks
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className={`border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                          <th className="py-2">Category</th>
                          <th className="py-2">Qualify</th>
                          <th className="py-2">Target / PSU</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/40 font-mono">
                        {currentExam.cutoffs.map((c) => (
                          <tr key={c.category}>
                            <td className="py-2 font-sans font-semibold">{c.category}</td>
                            <td className="py-2 text-amber-400">{c.qualify}</td>
                            <td className="py-2 text-emerald-400">{c.topPSU}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* NEXT HIGH-YIELD SYLLABUS TARGETS */}
            <div className={`rounded-2xl border p-5 space-y-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <Target className="w-4 h-4 text-amber-400" /> Next High-Yield Syllabus Targets
                  </h3>
                  <p className="text-xs text-slate-400">
                    Unmastered high-weightage GATE ME topics with textbook micro-lessons ready
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('syllabus')}
                  className="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1"
                >
                  Open Full Syllabus <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {syllabusStats.highYieldTargets.map((t) => (
                  <div key={t.id} className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${subCardBg}`}>
                    <div>
                      <div className="text-[11px] font-bold text-emerald-400">{t.subjectName}</div>
                      <div className="text-xs font-semibold mt-0.5 leading-snug"><MathText text={t.title} /></div>
                    </div>
                    <button
                      onClick={() => {
                        setExpandedMicroLessons((p) => ({ ...p, [t.id]: true }));
                        setActiveTab('syllabus');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-400 text-[11px] font-bold shrink-0"
                    >
                      Study
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* MOCK SCORE TREND & RETENTION ANALYTICS */}
            <div className={`rounded-2xl border p-5 space-y-4 tabular-nums ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" /> Performance & Spaced Retention Intelligence
                  </h3>
                  <p className="text-xs text-slate-400">
                    Track your CBT accuracy trajectory, SM-2 mature cards, and leech items requiring concept review
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  {mockHistory.length} Mocks Logged
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className={`p-3 rounded-xl border ${subCardBg}`}>
                  <div className="text-[11px] text-slate-400">Latest CBT Accuracy</div>
                  <div className="text-lg font-extrabold font-mono text-emerald-400">
                    {mockHistory[0] ? `${mockHistory[0].accuracy}%` : '—'}
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${subCardBg}`}>
                  <div className="text-[11px] text-slate-400">SM-2 Mature Cards</div>
                  <div className="text-lg font-extrabold font-mono text-cyan-400">
                    {sm2Stats.mature} / {sm2Stats.total}
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${subCardBg}`}>
                  <div className="text-[11px] text-slate-400">Mean Ease Factor</div>
                  <div className="text-lg font-extrabold font-mono text-amber-400">{sm2Stats.avgEase}×</div>
                </div>
                <div className={`p-3 rounded-xl border ${subCardBg}`}>
                  <div className="text-[11px] text-slate-400">Leech Alerts (≥3 Lapses)</div>
                  <div className="text-lg font-extrabold font-mono text-rose-400">{sm2Stats.leeches}</div>
                </div>
              </div>

              {mockHistory.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Recent CBT Mock History</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mockHistory.slice(0, 4).map((m) => (
                      <div key={m.id} className={`p-3 rounded-xl border flex items-center justify-between text-xs ${subCardBg}`}>
                        <div>
                          <div className="font-bold">{m.exam} • {m.mode}</div>
                          <div className="text-[11px] text-slate-400">{m.date}</div>
                        </div>
                        <div className="text-right font-mono">
                          <div className="font-bold text-emerald-400">{m.score} / {m.maxScore}</div>
                          <div className="text-[11px] text-cyan-400">{m.accuracy}% Acc</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cross-Exam Strategy Matrix */}
            <div className={`rounded-2xl border p-6 shadow-sm tabular-nums ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                    <Scale className="w-5 h-5 text-emerald-500" /> Cross-Exam Strategy & Overlap Matrix
                  </h2>
                  <p className={`text-xs ${mutedText}`}>
                    Compare syllabus overlap, calculator rules, and negative marking across major Mechanical Govt exams.
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className={`border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                      <th className="py-2.5 pr-4">Exam</th>
                      <th className="py-2.5 pr-4">Syllabus Overlap with GATE ME</th>
                      <th className="py-2.5 pr-4">Calculator Rule</th>
                      <th className="py-2.5 pr-4">Negative Marking</th>
                      <th className="py-2.5">Key Differentiator</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    <tr>
                      <td className="py-3 font-bold text-emerald-400">GATE ME</td>
                      <td className="py-3 font-mono">100% (Core Baseline)</td>
                      <td className="py-3">Virtual Scientific Calc</td>
                      <td className="py-3">1/3 MCQ (Zero MSQ/NAT)</td>
                      <td className="py-3">Deep conceptual numericals & NAT precision</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-cyan-400">GATE AE</td>
                      <td className="py-3 font-mono">~58% (Fluids, Thermo, SOM, Math)</td>
                      <td className="py-3">Virtual Scientific Calc</td>
                      <td className="py-3">1/3 MCQ (Zero MSQ/NAT)</td>
                      <td className="py-3">Gas dynamics, propulsion & flight stability</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-amber-400">UPSC ESE</td>
                      <td className="py-3 font-mono">~85% + GS + Mechatronics</td>
                      <td className="py-3 text-rose-400 font-semibold">No Calc in Prelims</td>
                      <td className="py-3">1/3 per wrong MCQ</td>
                      <td className="py-3">Paper-I GS + breadth across 14 subjects</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-purple-400">ISRO / DRDO</td>
                      <td className="py-3 font-mono">~92% Core Mechanical</td>
                      <td className="py-3 text-rose-400 font-semibold">No Calc in ISRO Written</td>
                      <td className="py-3">1/3 in ISRO ICRB</td>
                      <td className="py-3">Fast mental math + Thermal/Fluids/Design focus</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-sky-400">SSC / RRB JE</td>
                      <td className="py-3 font-mono">~75% (Direct Textbook Level)</td>
                      <td className="py-3">Virtual Calc in SSC Paper-II</td>
                      <td className="py-3">1/3 in Tier-II</td>
                      <td className="py-3">Boilers, turbines, pumps & workshop facts</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 2: SYLLABUS & MICRO-LESSONS TRACKER                             */}
        {/* =================================================================== */}
        {activeTab === 'syllabus' && (
          <div className="space-y-5">
            <div className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 tabular-nums ${cardBg}`}>
              <div>
                <h2 className="text-lg font-extrabold">Official GATE ME Syllabus & Micro-Lesson Handbook</h2>
                <p className={`text-xs ${mutedText}`}>
                  Click status pills to cycle mastery (<span className="text-slate-400">Start</span> →{' '}
                  <span className="text-amber-400">Learning</span> → <span className="text-emerald-400">Mastered</span>) and expand{' '}
                  <span className="text-cyan-400 font-semibold">Micro-Lessons</span> for assumptions, GATE traps & textbook equations.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-500">
                    {syllabusStats.mastered} Mastered • {syllabusStats.learning} In Progress
                  </div>
                  <div className={`text-[11px] ${mutedText}`}>{syllabusStats.pct}% Weighted Mastery</div>
                </div>
              </div>
            </div>

            {GATE_SYLLABUS.map((sec) => {
              const isExpanded = expandedSections[sec.sectionId];
              return (
                <div key={sec.sectionId} className={`rounded-2xl border overflow-hidden ${cardBg}`}>
                  <button
                    onClick={() => setExpandedSections((p) => ({ ...p, [sec.sectionId]: !p[sec.sectionId] }))}
                    className={`w-full px-5 py-4 flex items-center justify-between text-left transition-colors ${
                      darkMode ? 'bg-slate-900 hover:bg-slate-800/80' : 'bg-slate-100/80 hover:bg-slate-200/60'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-mono font-bold text-emerald-500">{sec.weightage}</span>
                      <h3 className="text-base font-extrabold">{sec.sectionTitle}</h3>
                    </div>
                    {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>

                  {isExpanded && (
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sec.subjects.map((sub) => (
                        <div key={sub.id} className={`rounded-xl border p-4 space-y-3 ${subCardBg}`}>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-sm flex items-center gap-2">
                              <span>{sub.name}</span>
                              {sub.highYield && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                                  High Yield
                                </span>
                              )}
                            </h4>
                            <span className="text-xs font-mono text-emerald-400">{sub.marksRange}</span>
                          </div>

                          <div className="space-y-2.5">
                            {sub.topics.map((topic) => {
                              const mastery = topicMastery[topic.id] || 'NOT_STARTED';
                              const micro = TOPIC_MICRO_LESSONS[topic.id];
                              const microOpen = !!expandedMicroLessons[topic.id];

                              if (
                                searchQuery.trim() !== '' &&
                                !topic.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
                                !sub.name.toLowerCase().includes(searchQuery.toLowerCase())
                              ) {
                                return null;
                              }

                              return (
                                <div key={topic.id} className="space-y-1.5">
                                  <div
                                    className={`p-2.5 rounded-lg border flex items-start gap-2.5 transition-all ${
                                      mastery === 'MASTERED'
                                        ? darkMode
                                          ? 'bg-emerald-950/30 border-emerald-800/60'
                                          : 'bg-emerald-50 border-emerald-200'
                                        : mastery === 'LEARNING'
                                        ? darkMode
                                          ? 'bg-amber-950/20 border-amber-800/50'
                                          : 'bg-amber-50/70 border-amber-200'
                                        : darkMode
                                        ? 'bg-slate-900/60 border-slate-800'
                                        : 'bg-white border-slate-200'
                                    }`}
                                  >
                                    <button
                                      onClick={() => cycleTopicMastery(topic.id)}
                                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 mt-0.5 border transition-colors ${
                                        mastery === 'MASTERED'
                                          ? 'bg-emerald-600 text-white border-emerald-500'
                                          : mastery === 'LEARNING'
                                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                                      }`}
                                      title="Click to cycle: Not Started → Learning → Mastered"
                                    >
                                      {mastery === 'MASTERED' ? '✓ Mastered' : mastery === 'LEARNING' ? '◐ Learning' : '○ Start'}
                                    </button>
                                    <div className="flex-1 text-xs leading-relaxed">
                                      <MathText text={topic.title} />
                                      {micro && (
                                        <button
                                          onClick={() =>
                                            setExpandedMicroLessons((p) => ({ ...p, [topic.id]: !p[topic.id] }))
                                          }
                                          className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-400 text-[10px] font-bold hover:bg-cyan-500/25"
                                        >
                                          <BookOpen className="w-3 h-3" />
                                          {microOpen ? 'Hide Notes' : 'Micro-Lesson'}
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  {micro && microOpen && (
                                    <div
                                      className={`ml-3 p-3.5 rounded-xl border text-xs space-y-2 ${
                                        darkMode ? 'bg-slate-950 border-cyan-900/50' : 'bg-cyan-50/40 border-cyan-200'
                                      }`}
                                    >
                                      <div>
                                        <span className="font-bold text-cyan-400">Key Assumptions: </span>
                                        <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                                          <MathText text={micro.assumptions} />
                                        </span>
                                      </div>
                                      <div>
                                        <span className="font-bold text-rose-400">GATE Trap: </span>
                                        <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                                          <MathText text={micro.trap} />
                                        </span>
                                      </div>
                                      {micro.equations && (
                                        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            Key Equations
                                          </div>
                                          <ul className="space-y-2">
                                            {micro.equations.map((eq, eIdx) => (
                                              <li
                                                key={eIdx}
                                                className="flex flex-wrap items-center justify-between gap-2 border-b last:border-b-0 border-slate-800/80 pb-1.5 last:pb-0"
                                              >
                                                <span className="text-[11px] font-medium text-slate-400">
                                                  • {eq.label}:
                                                </span>
                                                <span className="text-emerald-300 text-sm px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800">
                                                  {eq.math}
                                                </span>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                      <div className="text-[11px] text-amber-400">
                                        <strong>Quick Check:</strong> <MathText text={micro.quickCheck} />
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 3: FORMULA VAULT & ENGINEERING MINI-CALCULATORS                 */}
        {/* =================================================================== */}
        {activeTab === 'formulas' && (
          <div className="space-y-6">
            <EngineeringMiniCalculators darkMode={darkMode} />

            {/* Subject Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {['ALL', ...new Set(FORMULA_VAULT.map((f) => f.subject))].map((subj) => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubjectFilter(subj)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    selectedSubjectFilter === subj
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {subj === 'ALL' ? 'All Subjects' : subj}
                </button>
              ))}
            </div>

            {/* Formula Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFormulas.map((f) => (
                <div key={f.id} className={`rounded-2xl border p-5 space-y-3 shadow-sm ${cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">
                        {f.subject}
                      </span>
                      <span className={`text-xs ${mutedText}`}>{f.topic}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {f.exams.map((ex) => (
                        <span key={ex} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                          {ex}
                        </span>
                      ))}
                      <button
                        onClick={() => handleCopyFormula(f)}
                        className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                          darkMode ? 'bg-slate-950 border-slate-700 text-slate-300 hover:border-emerald-500' : 'bg-slate-100 border-slate-300 text-slate-700'
                        }`}
                        title="Copy equation text"
                      >
                        {copiedFormulaId === f.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedFormulaId === f.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <h3 className="font-bold text-base">{f.title}</h3>

                  {/* Textbook Bullet/Numbered Equation List */}
                  <div
                    className={`p-3.5 rounded-xl border ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-emerald-300' : 'bg-slate-50 border-slate-200 text-emerald-900'
                    }`}
                  >
                    <ol className="space-y-2.5">
                      {f.equations.map((eq, eIdx) => (
                        <li
                          key={eIdx}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 last:pb-0 border-b last:border-b-0 ${
                            darkMode ? 'border-slate-800/80' : 'border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-5 h-5 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                                darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {eIdx + 1}
                            </span>
                            <span className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                              {eq.label}
                            </span>
                          </div>
                          <div className="pl-7 sm:pl-0 text-sm sm:text-base tracking-wide overflow-x-auto">
                            {eq.math}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Variable Legend */}
                  {f.variables && (
                    <div className="flex flex-wrap gap-1.5">
                      {f.variables.map((v, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded-md text-[11px] border ${
                            darkMode ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-bold text-cyan-400">{v.sym}</span> = {v.desc}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="space-y-1 text-xs flex-1">
                      <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                        <span className="font-bold text-sky-400">When to apply: </span>
                        <MathText text={f.whenToUse} />
                      </p>
                      <p className={mutedText}>
                        <span className="font-bold text-amber-400">Exam Note: </span>
                        <MathText text={f.note} />
                      </p>
                    </div>
                    <button
                      onClick={() => jumpToRelatedFormulaQuestion(f.subject)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-400 hover:bg-emerald-600/25 text-xs font-bold shrink-0"
                    >
                      Related Qs →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 4: TOPIC-WISE PRACTICE QUESTION BANK (MCQ / MSQ / NAT)          */}
        {/* =================================================================== */}
        {activeTab === 'practice' && (
          <div className="space-y-5">
            {/* Filters */}
            <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardBg}`}>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={practiceSubject}
                  onChange={(e) => setPracticeSubject(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-800'
                  }`}
                >
                  <option value="ALL">All Subjects ({allQuestions.length} Questions)</option>
                  <option value="BOOKMARKED">Bookmarked Only ({bookmarkedQs.length})</option>
                  {[...new Set(allQuestions.map((q) => q.subject))].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {['ALL', 'MCQ', 'MSQ', 'NAT'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setPracticeTypeFilter(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      practiceTypeFilter === t
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : darkMode
                        ? 'bg-slate-950 text-slate-300 border-slate-800'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t === 'ALL' ? 'All Types' : t}
                  </button>
                ))}
              </div>
              <span className={`text-xs font-mono ${mutedText}`}>
                Showing {filteredPracticeQuestions.length} verified questions
              </span>
            </div>

            {/* Question List */}
            <div className="space-y-4">
              {filteredPracticeQuestions.map((q, index) => {
                const isRevealed = !!revealedSolutions[q.id];
                const userVal = practiceAnswers[q.id];
                const isBookmarked = bookmarkedQs.includes(q.id);

                return (
                  <div key={q.id} className={`rounded-2xl border p-5 space-y-4 shadow-sm ${cardBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-200 font-mono text-xs font-bold">
                          Q{index + 1} • {q.id}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
                          {q.subject}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-500/15 text-sky-400">
                          {q.type} • {q.marks}M
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/15 text-amber-400">
                          {q.difficulty}
                        </span>
                      </div>
                      <button
                        onClick={() => toggleBookmark(q.id)}
                        className={`p-2 rounded-lg border transition-colors ${
                          isBookmarked
                            ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                            : darkMode
                            ? 'border-slate-800 text-slate-400 hover:text-white'
                            : 'border-slate-200 text-slate-500'
                        }`}
                        title="Bookmark for Revision"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm sm:text-base font-semibold leading-relaxed">
                      <MathText text={q.question} />
                    </p>

                    {/* MCQ Options */}
                    {q.type === 'MCQ' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const selected = userVal === oIdx;
                          let style = darkMode
                            ? 'bg-slate-950 border-slate-800 hover:border-slate-600'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-400';
                          if (isRevealed) {
                            if (oIdx === q.correctAnswer) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                            else if (selected) style = 'bg-rose-500/20 border-rose-500 text-rose-300';
                          } else if (selected) {
                            style = 'bg-sky-500/20 border-sky-500';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => setPracticeAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center gap-2.5 ${style}`}
                            >
                              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-mono shrink-0">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>
                                <MathText text={opt} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* MSQ Multi-Select Options */}
                    {q.type === 'MSQ' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const arr = Array.isArray(userVal) ? userVal : [];
                          const selected = arr.includes(oIdx);
                          const isCorrectOpt = q.correctAnswer.includes(oIdx);
                          let style = darkMode
                            ? 'bg-slate-950 border-slate-800 hover:border-slate-600'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-400';
                          if (isRevealed) {
                            if (isCorrectOpt) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                            else if (selected) style = 'bg-rose-500/20 border-rose-500 text-rose-300';
                          } else if (selected) {
                            style = 'bg-sky-500/20 border-sky-500';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => {
                                const next = selected ? arr.filter((i) => i !== oIdx) : [...arr, oIdx];
                                setPracticeAnswers((p) => ({ ...p, [q.id]: next }));
                              }}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center gap-2.5 ${style}`}
                            >
                              {selected ? (
                                <CheckSquare className="w-4 h-4 text-sky-400 shrink-0" />
                              ) : (
                                <Square className="w-4 h-4 shrink-0" />
                              )}
                              <span>
                                <MathText text={opt} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* NAT Numeric Input */}
                    {q.type === 'NAT' && (
                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          type="text"
                          value={userVal || ''}
                          onChange={(e) => setPracticeAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                          placeholder="Enter numerical value..."
                          className={`px-4 py-2 rounded-xl border font-mono text-sm w-56 tabular-nums focus:outline-none focus:border-emerald-500 ${
                            darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                        {q.unit && <span className={`text-xs font-mono ${mutedText}`}>Unit: {q.unit}</span>}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => setRevealedSolutions((p) => ({ ...p, [q.id]: !p[q.id] }))}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all"
                      >
                        {isRevealed ? 'Hide Solution' : 'Check Answer & Step-by-Step Solution'}
                      </button>
                      <span className={`text-[11px] font-mono ${mutedText}`}>
                        Relevant: {q.examRelevance.join(' • ')}
                      </span>
                    </div>

                    {isRevealed && (
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs space-y-1.5">
                        <div className="font-bold text-emerald-400">
                          Correct Answer:{' '}
                          {q.type === 'MCQ'
                            ? `${String.fromCharCode(65 + q.correctAnswer)} (${q.options[q.correctAnswer]})`
                            : q.type === 'MSQ'
                            ? q.correctAnswer.map((i) => String.fromCharCode(65 + i)).join(', ')
                            : `${q.correctAnswer} ${q.unit || ''} (±${q.tolerance})`}
                        </div>
                        <p className={`leading-relaxed ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                          <MathText text={q.solution} />
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 4B: SPACED-REPETITION SMART REVIEW QUEUE                        */}
        {/* =================================================================== */}
        {activeTab === 'review' && (
          <div className={`rounded-2xl border p-5 space-y-5 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-400 mb-1">
                  <Brain className="w-3.5 h-3.5" /> Full SM-2 Long-Term Retention Engine
                </span>
                <h2 className="text-xl font-bold">Spaced-Repetition Smart Review Queue</h2>
                <p className={`text-xs mt-0.5 ${mutedText}`}>
                  Dynamic ease-factor scheduling with leech detection. Rate recall confidence after solving to compute your next optimal review interval.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 font-bold">
                  {dueReviewQuestions.length} Due Now
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                  {sm2Stats.mature} Mature
                </span>
                {sm2Stats.leeches > 0 && (
                  <span className="px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 font-bold">
                    {sm2Stats.leeches} Leeches
                  </span>
                )}
              </div>
            </div>

            {dueReviewQuestions.length === 0 ? (
              <div className={`p-8 rounded-2xl border text-center space-y-2 ${subCardBg}`}>
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <h3 className="font-bold text-base">All Scheduled Reviews Completed!</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Bookmark tricky questions in the Practice Bank or attempt a CBT Mock Test—any incorrect answers will automatically appear here for spaced repetition.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {dueReviewQuestions.map((q, idx) => {
                  const isRev = !!revealedSolutions[q.id];
                  const meta = reviewQueue[q.id] || { intervalDays: 1, reps: 0, ease: 2.5, lapses: 0 };
                  const isLeech = (meta.lapses || 0) >= 3;
                  return (
                    <div key={q.id} className={`p-5 rounded-xl border space-y-3 ${subCardBg}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-xs font-mono font-bold text-slate-200">
                            Due #{idx + 1} • {q.id}
                          </span>
                          <span className="text-xs font-bold text-emerald-400">{q.subject}</span>
                          <span className="text-[11px] font-mono text-slate-400">
                            Int: {meta.intervalDays}d • Reps: {meta.reps} • Ease: {(meta.ease || 2.5).toFixed(2)}×
                          </span>
                          {isLeech && (
                            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[10px] font-bold">
                              Leech ({meta.lapses} lapses — review micro-lesson)
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => setRevealedSolutions((p) => ({ ...p, [q.id]: !isRev }))}
                          className="px-3 py-1 rounded-lg bg-cyan-600/20 text-cyan-400 text-xs font-bold"
                        >
                          {isRev ? 'Hide Solution' : 'Reveal Answer & Rate Recall'}
                        </button>
                      </div>

                      <p className="text-sm font-semibold leading-relaxed">
                        <MathText text={q.question} />
                      </p>

                      {isRev && (
                        <div className="space-y-3 pt-2 border-t border-slate-800/80">
                          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs space-y-1">
                            <div className="font-bold text-emerald-400">
                              Answer:{' '}
                              {q.type === 'MCQ'
                                ? `${String.fromCharCode(65 + q.correctAnswer)} (${q.options[q.correctAnswer]})`
                                : q.type === 'MSQ'
                                ? q.correctAnswer.map((i) => String.fromCharCode(65 + i)).join(', ')
                                : `${q.correctAnswer} ${q.unit || ''}`}
                            </div>
                            <p className={darkMode ? 'text-slate-200' : 'text-slate-800'}>
                              <MathText text={q.solution} />
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-slate-400">Rate recall difficulty:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {[
                                { label: 'Again (Reset)', rating: 'AGAIN', cls: 'bg-rose-600 text-white' },
                                { label: 'Hard', rating: 'HARD', cls: 'bg-amber-600 text-white' },
                                { label: 'Good', rating: 'GOOD', cls: 'bg-emerald-600 text-white' },
                                { label: 'Easy', rating: 'EASY', cls: 'bg-cyan-600 text-white' }
                              ].map((btn) => (
                                <button
                                  key={btn.rating}
                                  onClick={() => recordSpacedReview(q.id, btn.rating === 'AGAIN', btn.rating)}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${btn.cls}`}
                                >
                                  {btn.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 5: TCS iON-STYLE CBT MOCK TEST ENGINE                           */}
        {/* =================================================================== */}
        {activeTab === 'mock' && (
          <div>
            {/* SETUP SCREEN */}
            {cbtPhase === 'setup' && (
              <div className={`rounded-2xl border p-6 sm:p-8 max-w-4xl mx-auto space-y-6 shadow-sm tabular-nums ${cardBg}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 mb-2">
                      <ShieldCheck className="w-4 h-4" /> Authentic TCS iON CBT Simulator
                    </span>
                    <h2 className="text-2xl font-extrabold">Configure Your GATE / PSU Mock Test</h2>
                    <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                      Features official status palette, sectional filtering, virtual scientific calculator, NAT keypad, and automated negative marking.
                    </p>
                  </div>
                  {savedActiveSession && (
                    <button
                      onClick={resumeSavedCbt}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow-md"
                    >
                      <RotateCcw className="w-4 h-4" /> Resume Unfinished Test
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      id: 'full_gate_sim',
                      title: 'Full 65-Question GATE Simulation',
                      desc: '65 Qs (10 GA + 55 ME) • 100 Marks • 180 Mins',
                      badge: 'Full Length'
                    },
                    {
                      id: 'full_gate_style',
                      title: 'Core Bank Mock Test',
                      desc: `All ${allQuestions.length} Bank Qs (MCQ + MSQ + NAT) • 180 Mins`,
                      badge: 'Standard'
                    },
                    {
                      id: 'quick_10',
                      title: 'Rapid 10-Question Sprint',
                      desc: '10 Mixed Questions • 25 Mins',
                      badge: 'Quick'
                    },
                    {
                      id: 'nat_drill',
                      title: 'NAT Precision Drill',
                      desc: 'Numerical Answer Type Only • 45 Mins',
                      badge: 'Zero Neg'
                    }
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => startCbtMock(m.id)}
                      className={`p-4 rounded-2xl border text-left transition-all hover:border-emerald-500 space-y-2 ${subCardBg}`}
                    >
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                        {m.badge}
                      </span>
                      <div className="font-bold text-sm">{m.title}</div>
                      <div className={`text-xs ${mutedText}`}>{m.desc}</div>
                      <div className="pt-1 text-xs font-bold text-emerald-500 flex items-center gap-1">
                        Start Test <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* RUNNING CBT INTERFACE */}
            {cbtPhase === 'running' && cbtQuestions[currentQIdx] && (
              <div className="space-y-4">
                {/* CBT Top Strip */}
                <div className={`rounded-2xl border px-5 py-3 flex flex-wrap items-center justify-between gap-3 tabular-nums ${cardBg}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm">{currentExam.shortName} CBT</span>
                    <div className="flex gap-1">
                      {[
                        { id: 'ALL', label: `All (${cbtQuestions.length})` },
                        { id: 'General Aptitude', label: 'GA' },
                        { id: 'Technical Core', label: 'Technical' }
                      ].map((sec) => (
                        <button
                          key={sec.id}
                          onClick={() => {
                            setCbtSectionFilter(sec.id);
                            if (sec.id !== 'ALL') {
                              const firstIdx = cbtQuestions.findIndex((q) => q.section === sec.id);
                              if (firstIdx !== -1) navigateToQuestion(firstIdx);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            cbtSectionFilter === sec.id
                              ? 'bg-emerald-600 text-white'
                              : darkMode
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {sec.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleJumpNextMarked}
                      className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-500/30 text-xs font-bold"
                    >
                      <Flag className="w-3.5 h-3.5" /> Next Marked
                    </button>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm font-bold text-amber-400">
                      <Clock className="w-4 h-4" />
                      <span>{formatTimer(timeLeftSec)}</span>
                    </div>
                    <button
                      onClick={() => setShowSubmitConfirm(true)}
                      className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                    >
                      Submit Exam
                    </button>
                  </div>
                </div>

                {/* Split Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Left: Question Canvas (8 cols) */}
                  <div className={`lg:col-span-8 rounded-2xl border p-6 flex flex-col justify-between min-h-[430px] ${cardBg}`}>
                    {(() => {
                      const q = cbtQuestions[currentQIdx];
                      const ans = cbtResponses[q.id];
                      return (
                        <div className="space-y-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/60">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-base">Question No. {currentQIdx + 1}</span>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
                                {q.subject}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono">
                              <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 font-bold">{q.type}</span>
                              <span className="text-emerald-400">+{q.marks}M</span>
                              <span className="text-rose-400">-{q.negative}M</span>
                            </div>
                          </div>

                          <p className="text-sm sm:text-base font-semibold leading-relaxed">
                            <MathText text={q.question} />
                          </p>

                          {/* MCQ */}
                          {q.type === 'MCQ' && (
                            <div className="space-y-2.5">
                              {q.options.map((opt, idx) => {
                                const selected = ans === idx;
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => setCbtResponses((p) => ({ ...p, [q.id]: idx }))}
                                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center gap-3 transition-all ${
                                      selected
                                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                                        : darkMode
                                        ? 'bg-slate-950 border-slate-800 hover:border-slate-600'
                                        : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                                    }`}
                                  >
                                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-mono text-xs shrink-0">
                                      {String.fromCharCode(65 + idx)}
                                    </span>
                                    <span>
                                      <MathText text={opt} />
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* MSQ */}
                          {q.type === 'MSQ' && (
                            <div className="space-y-2.5">
                              {q.options.map((opt, idx) => {
                                const arr = Array.isArray(ans) ? ans : [];
                                const selected = arr.includes(idx);
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => {
                                      const next = selected ? arr.filter((i) => i !== idx) : [...arr, idx];
                                      setCbtResponses((p) => ({ ...p, [q.id]: next }));
                                    }}
                                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center gap-3 transition-all ${
                                      selected
                                        ? 'bg-sky-600/20 border-sky-500 text-sky-300'
                                        : darkMode
                                        ? 'bg-slate-950 border-slate-800 hover:border-slate-600'
                                        : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                                    }`}
                                  >
                                    {selected ? (
                                      <CheckSquare className="w-4 h-4 text-sky-400 shrink-0" />
                                    ) : (
                                      <Square className="w-4 h-4 shrink-0" />
                                    )}
                                    <span>
                                      <MathText text={opt} />
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* NAT On-Screen Keypad */}
                          {q.type === 'NAT' && (
                            <div className="space-y-3 max-w-xs">
                              <input
                                type="text"
                                value={ans || ''}
                                onChange={(e) => setCbtResponses((p) => ({ ...p, [q.id]: e.target.value }))}
                                placeholder="Enter numerical answer..."
                                className={`w-full px-4 py-2.5 rounded-xl border font-mono text-base tabular-nums ${
                                  darkMode ? 'bg-slate-950 border-slate-700 text-emerald-400' : 'bg-slate-50 border-slate-300'
                                }`}
                              />
                              <div className="grid grid-cols-4 gap-1.5 font-mono text-xs font-bold tabular-nums">
                                {['7', '8', '9', '⌫', '4', '5', '6', '-', '1', '2', '3', '.', '0', 'Clear'].map((k) => (
                                  <button
                                    key={k}
                                    onClick={() => {
                                      const cur = String(ans || '');
                                      if (k === 'Clear') setCbtResponses((p) => ({ ...p, [q.id]: '' }));
                                      else if (k === '⌫') setCbtResponses((p) => ({ ...p, [q.id]: cur.slice(0, -1) }));
                                      else setCbtResponses((p) => ({ ...p, [q.id]: cur + k }));
                                    }}
                                    className={`py-2 rounded-lg border ${
                                      k === 'Clear'
                                        ? 'col-span-3 bg-rose-600/20 border-rose-500/40 text-rose-400'
                                        : darkMode
                                        ? 'bg-slate-950 border-slate-800 hover:bg-slate-800'
                                        : 'bg-slate-100 border-slate-300'
                                    }`}
                                  >
                                    {k}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Bottom Action Buttons */}
                    <div className="pt-6 mt-6 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={handleMarkForReviewAndNext}
                          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                        >
                          Mark for Review & Next
                        </button>
                        <button
                          onClick={handleClearResponse}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-bold ${
                            darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          Clear Response
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigateToQuestion(currentQIdx - 1)}
                          disabled={currentQIdx === 0}
                          className={`px-3 py-2 rounded-xl border text-xs font-bold disabled:opacity-40 ${
                            darkMode ? 'border-slate-700' : 'border-slate-300'
                          }`}
                        >
                          ← Prev
                        </button>
                        <button
                          onClick={handleSaveAndNext}
                          className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                        >
                          Save & Next →
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: TCS iON Question Palette (4 cols) */}
                  <div className={`lg:col-span-4 rounded-2xl border p-5 space-y-4 tabular-nums ${cardBg}`}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Question Status Palette (← / → Keys Supported)
                    </h3>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded bg-emerald-600 inline-block" /> Answered
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded bg-rose-600 inline-block" /> Not Answered
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-purple-600 inline-block" /> Marked Review
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded bg-slate-700 inline-block" /> Not Visited
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-2 pt-2 max-h-72 overflow-y-auto pr-1">
                      {cbtQuestions.map((q, idx) => {
                        if (cbtSectionFilter !== 'ALL' && q.section !== cbtSectionFilter) return null;
                        const st = cbtStatuses[q.id] || 'not_visited';
                        const isCur = idx === currentQIdx;
                        let bg = 'bg-slate-800 text-slate-300';
                        if (st === 'answered') bg = 'bg-emerald-600 text-white';
                        else if (st === 'not_answered') bg = 'bg-rose-600 text-white';
                        else if (st === 'marked') bg = 'bg-purple-600 text-white rounded-full';
                        else if (st === 'answered_marked')
                          bg = 'bg-purple-600 text-white rounded-full ring-2 ring-emerald-400';

                        return (
                          <button
                            key={q.id}
                            onClick={() => navigateToQuestion(idx)}
                            className={`h-9 font-mono text-xs font-bold rounded-lg transition-transform ${bg} ${
                              isCur ? 'ring-2 ring-amber-400 scale-105' : ''
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* POST-CBT RESULT & ANALYTICS DASHBOARD */}
            {cbtPhase === 'result' && cbtResult && (
              <div className="space-y-6 tabular-nums">
                <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
                        CBT Scorecard & Analytics
                      </span>
                      <h2 className="text-2xl font-extrabold mt-1">
                        Net Score: <span className="text-emerald-500">{cbtResult.score}</span> / {cbtResult.maxScore}
                      </h2>
                    </div>
                    <button
                      onClick={() => setCbtPhase('setup')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    >
                      Take Another Mock Test
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className={`p-3 rounded-xl border ${subCardBg}`}>
                      <div className="text-xs text-slate-400">Accuracy</div>
                      <div className="text-xl font-extrabold font-mono text-sky-400">{cbtResult.accuracy}%</div>
                    </div>
                    <div className={`p-3 rounded-xl border ${subCardBg}`}>
                      <div className="text-xs text-slate-400">Correct</div>
                      <div className="text-xl font-extrabold font-mono text-emerald-500">{cbtResult.correctCount}</div>
                    </div>
                    <div className={`p-3 rounded-xl border ${subCardBg}`}>
                      <div className="text-xs text-slate-400">Incorrect</div>
                      <div className="text-xl font-extrabold font-mono text-rose-500">{cbtResult.incorrectCount}</div>
                    </div>
                    <div className={`p-3 rounded-xl border ${subCardBg}`}>
                      <div className="text-xs text-slate-400">Unattempted</div>
                      <div className="text-xl font-extrabold font-mono text-slate-400">{cbtResult.unattemptedCount}</div>
                    </div>
                  </div>

                  {/* Subject-Wise Breakdown */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Subject-Wise Score Breakdown</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {Object.entries(cbtResult.subjectBreakdown).map(([subj, info]) => (
                        <div key={subj} className={`p-3 rounded-xl border text-xs ${subCardBg}`}>
                          <div className="font-bold">{subj}</div>
                          <div className="flex justify-between mt-1 font-mono text-slate-400">
                            <span>
                              {info.correct}/{info.total} Correct
                            </span>
                            <span className="text-emerald-400 font-bold">
                              {info.score.toFixed(2)} / {info.max}M
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Filterable Post-Exam Solution Review */}
                <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold">Detailed Solution Review</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'ALL', label: `All (${cbtResult.detailed.length})` },
                        { id: 'INCORRECT', label: `Incorrect (${cbtResult.incorrectCount})` },
                        { id: 'UNATTEMPTED', label: `Unattempted (${cbtResult.unattemptedCount})` },
                        { id: 'MARKED', label: 'Marked for Review' }
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setReviewFilter(f.id)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            reviewFilter === f.id
                              ? 'bg-emerald-600 text-white'
                              : darkMode
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {cbtResult.detailed
                      .filter((q) => {
                        if (reviewFilter === 'INCORRECT') return q.status === 'incorrect';
                        if (reviewFilter === 'UNATTEMPTED') return q.status === 'unattempted';
                        if (reviewFilter === 'MARKED') {
                          const st = cbtStatuses[q.id];
                          return st === 'marked' || st === 'answered_marked';
                        }
                        return true;
                      })
                      .map((q, idx) => (
                        <div key={q.id} className={`p-4 rounded-xl border space-y-2 ${subCardBg}`}>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold">
                              Q{idx + 1} • {q.subject} ({q.type})
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded font-mono font-bold ${
                                q.status === 'correct'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : q.status === 'incorrect'
                                  ? 'bg-rose-500/20 text-rose-400'
                                  : 'bg-slate-700 text-slate-300'
                              }`}
                            >
                              {q.status.toUpperCase()} ({q.delta >= 0 ? `+${q.delta}` : q.delta}M)
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold">
                            <MathText text={q.question} />
                          </p>
                          <p className="text-xs text-emerald-400 leading-relaxed">
                            <strong>Solution:</strong> <MathText text={q.solution} />
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* SUBMIT CONFIRMATION MODAL */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl border p-6 space-y-4 shadow-2xl ${cardBg}`}>
            <h3 className="text-lg font-extrabold flex items-center gap-2 text-amber-400">
              <AlertTriangle className="w-5 h-5" /> Submit CBT Mock Exam?
            </h3>
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              Once submitted, your responses will be evaluated with official GATE negative marking and any incorrect questions will be added to your Smart Review queue.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className={`px-4 py-2 rounded-xl border text-xs font-bold ${
                  darkMode ? 'border-slate-700' : 'border-slate-300'
                }`}
              >
                Continue Test
              </button>
              <button
                onClick={submitCbtMock}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JSON QUESTION BATCH IMPORT MODAL */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className={`max-w-lg w-full rounded-2xl border p-6 space-y-4 shadow-2xl ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold flex items-center gap-2 text-cyan-400">
                <Upload className="w-5 h-5" /> Import Custom Question Batch (JSON)
              </h3>
              <button onClick={() => setShowImportModal(false)} className="p-1 rounded hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              Paste a JSON array of questions or <code>{`{"questions": [...]}`}</code> with fields:{' '}
              <code>subject, type ("MCQ"|"MSQ"|"NAT"), marks, question, options, correctAnswer, solution</code>.
            </p>
            <textarea
              rows={7}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='[{"subject":"Thermodynamics","type":"NAT","marks":2,"question":"Find Carnot efficiency between 1000 K and 300 K (%).","correctAnswer":"70","tolerance":0.2,"solution":"1 - 300/1000 = 70%"}]'
              className={`w-full p-3 rounded-xl border font-mono text-xs focus:outline-none focus:border-cyan-500 ${
                darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            />
            {importStatus && <div className="text-xs font-bold text-emerald-400">{importStatus}</div>}
            <div className="flex justify-between items-center pt-1">
              <span className="text-[11px] font-mono text-slate-400">
                Custom Qs loaded: {customQuestions.length}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowImportModal(false)}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold ${
                    darkMode ? 'border-slate-700' : 'border-slate-300'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleImportJsonBatch}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
                >
                  Import Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GUIDED ONBOARDING MODAL FOR FIRST-TIME ASPIRANTS */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl border p-6 shadow-2xl space-y-4 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">
                Quick Tour • Step {onboardingStep + 1} of 4
              </span>
              <button
                onClick={() => {
                  setShowOnboarding(false);
                  try {
                    localStorage.setItem('engigov_onboarding_done', 'true');
                  } catch {}
                }}
                className="text-xs text-slate-400 hover:text-white"
              >
                Skip
              </button>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-extrabold">
                {[
                  '1. Master the 13-Subject GATE ME Syllabus',
                  '2. Interactive Visual Solvers & Formula Vault',
                  '3. SM-2 Spaced-Repetition Review Queue',
                  '4. Full 65-Question GATE CBT Simulation & JSON Import'
                ][onboardingStep]}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {[
                  'Cycle topic mastery states (Start → Learning → Mastered) and expand textbook Micro-Lessons with Assumptions, GATE Traps, and Quick Checks.',
                  'Explore live SVG Mohr’s Circle, Simply Supported Beam SFD/BMD, and Psychrometric state-point visualizers alongside copyable textbook equations.',
                  'Any question you bookmark or miss in a CBT Mock automatically enters your SM-2 review queue with ease-factor scheduling and leech detection.',
                  'Simulate a full 180-minute GATE paper with a draggable TCS iON scientific calculator, and import custom JSON question batches anytime.'
                ][onboardingStep]}
              </p>
            </div>
            <div className="flex justify-between items-center pt-2">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((s) => (
                  <span key={s} className={`w-2 h-2 rounded-full ${s === onboardingStep ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                ))}
              </div>
              <button
                onClick={() => {
                  if (onboardingStep < 3) setOnboardingStep((s) => s + 1);
                  else {
                    setShowOnboarding(false);
                    try {
                      localStorage.setItem('engigov_onboarding_done', 'true');
                    } catch {}
                  }
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                {onboardingStep < 3 ? 'Next Tip' : 'Start Studying'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING DRAGGABLE TCS iON VIRTUAL SCIENTIFIC CALCULATOR */}
      <VirtualCalculator isOpen={calcOpen} onClose={() => setCalcOpen(false)} darkMode={darkMode} />
    </div>
  );
}