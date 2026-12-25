// Exam-style drill questions for LASU 200L 1st Semester Engineering courses.
// Keyed by course id matching src/data/lasu200l.js.

export const QUIZZES = {
  'ece-201': [
    {
      id: 'q-ece201-1',
      question:
        'A 12 Ω resistor is connected across a 24 V DC supply. What is the power dissipated by the resistor?',
      options: ['2 W', '24 W', '48 W', '288 W'],
      answer: 2,
      explanation:
        'P = V² / R = 24² / 12 = 576 / 12 = 48 W (or I = V/R = 2 A, P = VI = 24 × 2 = 48 W).',
    },
    {
      id: 'q-ece201-2',
      question:
        'Three identical resistors of 6 Ω each are connected in Delta (Δ). What is the value of each resistor in the equivalent Star (Y) network?',
      options: ['2 Ω', '3 Ω', '12 Ω', '18 Ω'],
      answer: 0,
      explanation:
        'For a balanced Δ-to-Y conversion, R_Y = R_Δ / 3 = 6 / 3 = 2 Ω.',
    },
    {
      id: 'q-ece201-3',
      question:
        'In an ideal step-up transformer, which of the following is true when going from primary to secondary?',
      options: [
        'Voltage increases and current increases',
        'Voltage increases and current decreases',
        'Frequency increases and voltage increases',
        'Power increases proportionally to turns ratio',
      ],
      answer: 1,
      explanation:
        'In an ideal transformer, power and frequency stay constant (V₁I₁ = V₂I₂). Stepping up voltage steps down current.',
    },
  ],
  'ece-203': [
    {
      id: 'q-ece203-1',
      question:
        'To find the Thévenin equivalent resistance R_th of a linear network containing independent sources, you should:',
      options: [
        'Short all current sources and open all voltage sources',
        'Open all current sources and short all voltage sources',
        'Remove the load and double all independent sources',
        'Short the load terminals directly',
      ],
      answer: 1,
      explanation:
        'Deactivating independent sources means replacing voltage sources with short circuits (V=0) and current sources with open circuits (I=0).',
    },
    {
      id: 'q-ece203-2',
      question:
        'In a series RLC circuit at resonance, what is the total impedance Z?',
      options: ['Z = R + jωL', 'Z = R', 'Z = 0', 'Z = ωL + 1/(ωC)'],
      answer: 1,
      explanation:
        'At resonance, X_L = X_C so their reactive parts cancel out (jX_L − jX_C = 0), leaving purely resistive impedance Z = R.',
    },
    {
      id: 'q-ece203-3',
      question:
        'A Wheatstone bridge is used primarily to accurately measure an unknown:',
      options: ['Frequency', 'Capacitance', 'Resistance', 'Inductance'],
      answer: 2,
      explanation:
        'A Wheatstone bridge balances four resistive arms to precisely measure an unknown resistance.',
    },
  ],
  'ece-207': [
    {
      id: 'q-ece207-1',
      question:
        'Which protocol is responsible for translating a human-readable domain name (like lasu.edu.ng) into an IP address?',
      options: ['HTTP', 'DNS', 'SMTP', 'FTP'],
      answer: 1,
      explanation:
        'DNS (Domain Name System) maps domain names to IP addresses so browsers can locate servers.',
    },
    {
      id: 'q-ece207-2',
      question:
        'In the CIA triad of information security, what does the "I" stand for?',
      options: ['Identity', 'Integrity', 'Isolation', 'Inspection'],
      answer: 1,
      explanation:
        'The CIA triad is Confidentiality, Integrity (data is not altered in an unauthorized way), and Availability.',
    },
    {
      id: 'q-ece207-3',
      question:
        'Which tool is standard in modern software teams for tracking code changes and collaborating on repositories?',
      options: ['Microsoft Paint', 'Git', 'BIOS', 'DHCP'],
      answer: 1,
      explanation:
        'Git is the industry-standard distributed version control system.',
    },
  ],
  'ece-211': [
    {
      id: 'q-ece211-1',
      question:
        'According to De Morgan’s theorem, the Boolean expression (A + B)′ is equivalent to:',
      options: ['A′ + B′', 'A′ · B′', 'A · B', '(A · B)′'],
      answer: 1,
      explanation:
        'De Morgan’s first law states that the complement of a sum equals the product of the complements: (A + B)′ = A′ · B′.',
    },
    {
      id: 'q-ece211-2',
      question:
        'Which CPU component holds the memory address of the next instruction to be executed?',
      options: [
        'Arithmetic Logic Unit (ALU)',
        'Program Counter (PC)',
        'Cache Controller',
        'Accumulator',
      ],
      answer: 1,
      explanation:
        'The Program Counter (PC) keeps track of the address of the next instruction to fetch from memory.',
    },
    {
      id: 'q-ece211-3',
      question:
        'In object-oriented programming (OOP), bundling data and the methods that operate on it into a single unit is called:',
      options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Recursion'],
      answer: 2,
      explanation:
        'Encapsulation hides internal state and groups data with the methods that manipulate it.',
    },
  ],
  'mee-203': [
    {
      id: 'q-mee203-1',
      question:
        'In orthographic projection, the standard view placed directly below the front view in first-angle projection is the:',
      options: ['Right-side view', 'Plan (top) view', 'Rear view', 'Auxiliary view'],
      answer: 1,
      explanation:
        'In first-angle projection, the plan (top) view is placed below the front elevation.',
    },
    {
      id: 'q-mee203-2',
      question:
        'Which manufacturing method builds a part layer by layer from a digital 3D model?',
      options: ['CNC milling', 'Lathe turning', 'Additive manufacturing (3D printing)', 'Die stamping'],
      answer: 2,
      explanation:
        '3D printing is an additive process, unlike milling or turning which are subtractive.',
    },
  ],
  'mee-205': [
    {
      id: 'q-mee205-1',
      question:
        'In steady, incompressible flow through a pipe, the continuity equation states that A₁V₁ = A₂V₂. If the cross-sectional area halves, the velocity:',
      options: ['Halves', 'Stays the same', 'Doubles', 'Quadruples'],
      answer: 2,
      explanation:
        'Because A₁V₁ = A₂V₂, halving the area requires doubling the flow velocity to conserve mass.',
    },
    {
      id: 'q-mee205-2',
      question:
        'Which dimensionless number is used to predict whether pipe flow is laminar or turbulent?',
      options: ['Mach number', 'Reynolds number', 'Froude number', 'Nusselt number'],
      answer: 1,
      explanation:
        'The Reynolds number (Re = ρVD/μ) compares inertial forces to viscous forces to classify flow regimes.',
    },
  ],
  'mee-207': [
    {
      id: 'q-mee207-1',
      question:
        'For a rigid body in static equilibrium in a plane, which set of equations must be satisfied?',
      options: [
        'ΣF_x = 0 only',
        'ΣF_x = 0 and ΣF_y = 0 only',
        'ΣF_x = 0, ΣF_y = 0, and ΣM = 0',
        'ΣM = 0 only',
      ],
      answer: 2,
      explanation:
        'Both net force (horizontal and vertical) and net moment about any point must be zero for 2D static equilibrium.',
    },
    {
      id: 'q-mee207-2',
      question:
        'A 2 kg body moves at 5 m/s. What is its kinetic energy?',
      options: ['5 J', '10 J', '25 J', '50 J'],
      answer: 2,
      explanation: 'KE = ½mv² = ½ × 2 × 5² = 25 J.',
    },
  ],
  'mee-209': [
    {
      id: 'q-mee209-1',
      question:
        'If f(x, y) = 3x²y + y³, what is the partial derivative ∂f/∂x?',
      options: ['6xy', '6xy + 3y²', '3x² + 3y²', '6x'],
      answer: 0,
      explanation:
        'Differentiating with respect to x treats y as a constant: ∂/∂x(3x²y) = 6xy and ∂/∂x(y³) = 0.',
    },
    {
      id: 'q-mee209-2',
      question:
        'What is the determinant of the 2×2 matrix [[3, 2], [1, 4]]?',
      options: ['10', '12', '14', '−10'],
      answer: 0,
      explanation: 'det = ad − bc = (3 × 4) − (2 × 1) = 12 − 2 = 10.',
    },
    {
      id: 'q-mee209-3',
      question:
        'What is the dot product of vectors a = (2, 3, −1) and b = (4, −1, 2)?',
      options: ['3', '5', '9', '13'],
      answer: 0,
      explanation: 'a · b = (2)(4) + (3)(−1) + (−1)(2) = 8 − 3 − 2 = 3.',
    },
  ],
  'ent-211': [
    {
      id: 'q-ent211-1',
      question:
        'Joseph Schumpeter is best known in entrepreneurship theory for the concept of:',
      options: [
        'Scientific management',
        'Creative destruction',
        'Supply-side taxation',
        'Balanced scorecards',
      ],
      answer: 1,
      explanation:
        'Schumpeter introduced "creative destruction" to describe how innovation replaces outdated products and business models.',
    },
  ],
  'ase-201': [
    {
      id: 'q-ase201-1',
      question:
        'Which of the following is NOT one of the four primary aerodynamic forces acting on an aircraft in steady flight?',
      options: ['Lift', 'Drag', 'Torque', 'Thrust'],
      answer: 2,
      explanation:
        'The four fundamental forces on an aircraft are Lift, Weight, Thrust, and Drag.',
    },
  ],
  'che-201': [
    {
      id: 'q-che201-1',
      question:
        'For a steady-state, non-reacting chemical process, the general mass balance simplifies to:',
      options: [
        'Input + Generation = Output',
        'Input = Output',
        'Accumulation = Output',
        'Input − Output = Accumulation',
      ],
      answer: 1,
      explanation:
        'At steady state, Accumulation = 0; with no reaction, Generation = Consumption = 0, so Input = Output.',
    },
  ],
}
