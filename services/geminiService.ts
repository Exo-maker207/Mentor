
import { UserPreferences, QuestionType, GeneratedQuestion, Subject, Language, GradeLevel, Difficulty } from "../types";

// --- HELPERS ---

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pickRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const formatNum = (num: number) => Number.isInteger(num) ? num.toString() : num.toFixed(2);
const shuffle = <T>(array: T[]) => array.sort(() => Math.random() - 0.5);

// --- DATASETS (ALIGNED WITH MODULES) ---

// S4: Computer Science
const S4_CS_TOPICS = [
  { term: "Input Device", def: "Hardware used to send data to a computer (e.g., Keyboard).", cat: "Hardware" },
  { term: "Output Device", def: "Hardware used to receive data from a computer (e.g., Monitor).", cat: "Hardware" },
  { term: "RAM", def: "Volatile memory that stores data currently in use.", cat: "Memory" },
  { term: "ROM", def: "Non-volatile memory storing boot instructions.", cat: "Memory" },
  { term: "CPU", def: "Central Processing Unit - Processes instructions.", cat: "Hardware" },
  { term: "Bit", def: "Smallest unit of data (0 or 1).", cat: "Data Rep" },
  { term: "Byte", def: "A group of 8 bits.", cat: "Data Rep" }
];

// S5: Computer Science
const S5_CS_TOPICS = [
  { term: "Algorithm", def: "A step-by-step procedure for solving a problem.", cat: "Algorithms" },
  { term: "Flowchart", def: "Diagrammatic representation of an algorithm.", cat: "Algorithms" },
  { term: "Array", def: "Collection of elements identified by index.", cat: "Data Structures" },
  { term: "Variable", def: "Named storage location for data.", cat: "Programming" },
  { term: "Loop", def: "Repeated execution of code block.", cat: "Programming" },
  { term: "Boolean", def: "Data type with two possible values: True/False.", cat: "Logic" }
];

// S6: Computer Science (Advanced)
const S6_CS_TOPICS = [
  { term: "Object", def: "An instance of a class containing data and methods.", cat: "OOP" },
  { term: "Class", def: "A blueprint for creating objects.", cat: "OOP" },
  { term: "Inheritance", def: "Mechanism where a class derives properties from another class.", cat: "OOP" },
  { term: "Encryption", def: "Encoding information so only authorized parties can access it.", cat: "Security" },
  { term: "Ethics in AI", def: "Moral issues related to artificial intelligence usage.", cat: "Ethics" },
  { term: "Linked List", def: "Linear data structure where elements point to the next node.", cat: "Data Structures" }
];

// S4: Entrepreneurship
const S4_ENT_TOPICS = [
  { term: "Entrepreneur", def: "Person who sets up a business, taking financial risks.", cat: "Intro" },
  { term: "Sole Proprietorship", def: "Business owned by one person.", cat: "Legal Forms" },
  { term: "Partnership", def: "Business owned by 2-20 people sharing profits.", cat: "Legal Forms" },
  { term: "Limited Company", def: "Business with separate legal identity from owners.", cat: "Legal Forms" },
  { term: "Capital", def: "Money/assets used to start a business.", cat: "Finance" }
];

// S5: Entrepreneurship
const S5_ENT_TOPICS = [
    { term: "Marketing Mix", def: "4Ps: Product, Price, Place, Promotion.", cat: "Marketing" },
    { term: "Business Plan", def: "Document outlining business goals and strategies.", cat: "Planning" },
    { term: "Balance Sheet", def: "Statement of assets, liabilities, and capital.", cat: "Finance" },
    { term: "SWOT", def: "Strengths, Weaknesses, Opportunities, Threats.", cat: "Planning" },
    { term: "Market Research", def: "Gathering consumer preference data.", cat: "Marketing" }
];

// S6: Entrepreneurship (Advanced)
const S6_ENT_TOPICS = [
    { term: "Merger", def: "Two companies combining to form a new entity.", cat: "Growth" },
    { term: "Acquisition", def: "One company purchasing another.", cat: "Growth" },
    { term: "Franchise", def: "License to use a company's brand and systems.", cat: "Growth" },
    { term: "Maslow's Hierarchy", def: "Theory of motivation based on human needs.", cat: "HRM" },
    { term: "Business Ethics", def: "Moral principles guiding business conduct.", cat: "Ethics" },
    { term: "Globalisation", def: "Process of interaction among people/companies worldwide.", cat: "Global Business" }
];

// S4: Economics
const S4_ECON_TOPICS = [
  { term: "Scarcity", def: "Unlimited wants vs limited resources.", cat: "Intro" },
  { term: "Opportunity Cost", def: "Value of the next best alternative.", cat: "Intro" },
  { term: "Demand", def: "Willingness and ability to buy.", cat: "Micro" },
  { term: "Supply", def: "Willingness to sell at a price.", cat: "Micro" },
  { term: "Factors of Production", def: "Land, Labor, Capital, Enterprise.", cat: "Production" }
];

// S5: Economics
const S5_ECON_TOPICS = [
  { term: "GDP", def: "Total value of goods produced in a country.", cat: "Macro" },
  { term: "Inflation", def: "General rise in price levels.", cat: "Macro" },
  { term: "Fiscal Policy", def: "Government spending and taxation policy.", cat: "Policy" },
  { term: "Monetary Policy", def: "Central bank control of money supply.", cat: "Policy" },
  { term: "Unemployment", def: "State of being jobless while seeking work.", cat: "Macro" }
];

// S6: Economics (International)
const S6_ECON_TOPICS = [
  { term: "Comparative Advantage", def: "Ability to produce at lower opportunity cost.", cat: "Trade" },
  { term: "Protectionism", def: "Restricting trade to protect local industries.", cat: "Trade" },
  { term: "Tariff", def: "Tax imposed on imported goods.", cat: "Trade" },
  { term: "Exchange Rate", def: "Price of one currency in terms of another.", cat: "Finance" },
  { term: "Development", def: "Improvement in economic welfare and quality of life.", cat: "Development" },
  { term: "WTO", def: "World Trade Organization - regulates international trade.", cat: "Institutions" }
];

// --- MATHS GENERATOR ---

const generateMathQuestion = (prefs: UserPreferences): Partial<GeneratedQuestion> => {
  const isFr = prefs.language === Language.FR;
  const grade = prefs.grade;
  
  // --- S6: CALCULUS (Differentiation/Integration) ---
  if (grade === GradeLevel.S6) {
    if (Math.random() > 0.5) {
      // Differentiation
      const a = randomInt(2, 6);
      const n = randomInt(2, 5);
      // f(x) = ax^n -> f'(x) = anx^(n-1)
      const ansCoeff = a * n;
      const ansPow = n - 1;
      
      const qText = isFr 
        ? `Trouver la dérivée de $f(x) = ${a}x^{${n}}$`
        : `Find the derivative of $f(x) = ${a}x^{${n}}$`;
      
      const ans = `${ansCoeff}x^${ansPow}`;
      const wrong1 = `${a}x^${n-1}`;
      const wrong2 = `${ansCoeff}x^${n}`;
      const wrong3 = `${Math.floor(a/n)}x^${ansPow}`;

      return {
        topic: "Calculus",
        difficulty: "Hard",
        questionText: qText,
        correctAnswer: ans,
        options: shuffle([ans, wrong1, wrong2, wrong3]),
        explanation: "Power Rule: $\\frac{d}{dx}(ax^n) = anx^{n-1}$"
      };
    } else {
      // Indefinite Integration
      const coeff = randomInt(2, 6) * 2; // ensure divisible
      const n = 1; 
      // int (coeff * x) dx = (coeff/2)x^2 + C
      
      const qText = isFr 
        ? `Trouver l'intégrale : $\\int ${coeff}x \\, dx$`
        : `Find the integral: $\\int ${coeff}x \\, dx$`;

      const newCoeff = coeff / 2;
      const ans = `${newCoeff}x^2 + C`;
      const wrong1 = `${coeff}x^2 + C`;
      const wrong2 = `${coeff} + C`;
      const wrong3 = `${newCoeff}x + C`;

      return {
        topic: "Calculus",
        difficulty: "Hard",
        questionText: qText,
        correctAnswer: ans,
        options: shuffle([ans, wrong1, wrong2, wrong3]),
        explanation: "Power Rule for Integration: $\\int x^n dx = \\frac{x^{n+1}}{n+1}$"
      };
    }
  }

  // --- S5: LOGS & SEQUENCES ---
  else if (grade === GradeLevel.S5) {
    if (Math.random() > 0.5) {
        // Logarithms
        const base = randomInt(2, 5);
        const power = randomInt(2, 3);
        const val = Math.pow(base, power);
        return {
            topic: "Logarithms",
            difficulty: "Medium",
            questionText: isFr 
                ? `Résoudre pour x: $\\log_{${base}}(x) = ${power}$` 
                : `Solve for x: $\\log_{${base}}(x) = ${power}$`,
            correctAnswer: val.toString(),
            options: shuffle([val.toString(), (val*2).toString(), (base*power).toString(), (val+base).toString()]),
            explanation: `Def: $x = ${base}^{${power}}$`
        };
    }
    // Sequences
    const a = randomInt(1, 5);
    const d = randomInt(2, 4);
    const n = randomInt(5, 8);
    const ans = a + (n-1)*d;
    return {
        topic: "Sequences",
        difficulty: "Medium",
        questionText: isFr
            ? `Trouver le ${n}ème terme (AP) : ${a}, ${a+d}, ${a+2*d}...`
            : `Find the ${n}th term (AP): ${a}, ${a+d}, ${a+2*d}...`,
        correctAnswer: ans.toString(),
        options: shuffle([ans.toString(), (ans+d).toString(), (ans-d).toString(), (a*n).toString()]),
        explanation: "$u_n = a + (n-1)d$"
    };
  }

  // --- S4: VECTORS & ALGEBRA ---
  else {
      // Vectors
      if (Math.random() > 0.5) {
          const x1 = randomInt(3, 4); // simple pythagorean triples often
          const y1 = randomInt(0, 0) === 0 ? 4 : 3; // rough hack for 3,4,5
          const mag = 5; 
          return {
              topic: "Vectors",
              difficulty: "Medium",
              questionText: isFr
                 ? `Calculer la norme : $\\vec{v} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$`
                 : `Calculate magnitude: $\\vec{v} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$`,
              correctAnswer: "5",
              options: shuffle(["5", "7", "12", "25"]),
              explanation: "$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$"
          };
      }
      // Linear
      const m = randomInt(2, 5);
      const x = randomInt(2, 5);
      const c = randomInt(1, 5);
      const y = m*x + c;
      return {
          topic: "Algebra",
          difficulty: "Easy",
          questionText: isFr
            ? `Si $y = ${m}x + ${c}$ et $x = ${x}$, trouver $y$.`
            : `If $y = ${m}x + ${c}$ and $x = ${x}$, find $y$.`,
          correctAnswer: y.toString(),
          options: shuffle([y.toString(), (y+1).toString(), (y-1).toString(), (m*x).toString()]),
          explanation: "Substitution"
      };
  }
};

// --- CS GENERATOR ---

const generateCSQuestion = (prefs: UserPreferences): Partial<GeneratedQuestion> => {
    const isFr = prefs.language === Language.FR;
    const isCalcMode = prefs.questionType === QuestionType.CALCULATION;

    // S6: Logic Gates / Advanced Calc
    if (prefs.grade === GradeLevel.S6 && isCalcMode) {
         // Logic Gate simulation? Simple boolean algebra
         return {
            topic: "Boolean Algebra",
            difficulty: "Hard",
            questionText: "A = 1, B = 0. What is (A OR B) AND (NOT B)?",
            correctAnswer: "1",
            options: shuffle(["1", "0", "NULL", "Error"]),
            explanation: "(1 OR 0) is 1. NOT 0 is 1. 1 AND 1 is 1."
         };
    }
    
    // S4/S5 Binary Calc
    if (isCalcMode) {
        const decimal = randomInt(5, 30);
        const binary = decimal.toString(2);
        return {
            topic: "Binary",
            difficulty: "Medium",
            questionText: isFr 
                ? `Convertir ${decimal} en binaire.`
                : `Convert ${decimal} to binary.`,
            correctAnswer: binary,
            options: shuffle([binary, (decimal+1).toString(2), (decimal-1).toString(2), "111000"]),
            explanation: isFr ? "Divisions par 2." : "Divide by 2."
        };
    }

    // Theory
    let bank = S4_CS_TOPICS;
    if (prefs.grade === GradeLevel.S5) bank = S5_CS_TOPICS;
    if (prefs.grade === GradeLevel.S6) bank = S6_CS_TOPICS;

    const concept = pickRandom(bank);
    return {
        topic: concept.cat,
        difficulty: "Easy",
        questionText: isFr ? `Définir : ${concept.term}` : `Define: ${concept.term}`,
        correctAnswer: concept.def,
        options: shuffle(bank.map(c => c.def).slice(0, 4)),
        explanation: ""
    };
};

// --- ECON GENERATOR ---

const generateEconomicsQuestion = (prefs: UserPreferences): Partial<GeneratedQuestion> => {
    const isFr = prefs.language === Language.FR;
    const isCalcMode = prefs.questionType === QuestionType.CALCULATION;

    // S6: Exchange Rates
    if (prefs.grade === GradeLevel.S6 && isCalcMode) {
        const rate = 1200;
        const usd = randomInt(10, 50);
        const rwf = usd * rate;
        return {
            topic: "Exchange Rate",
            difficulty: "Medium",
            questionText: isFr
               ? `1 USD = ${rate} RWF. Combien coûte ${usd} USD en RWF?`
               : `1 USD = ${rate} RWF. How much is ${usd} USD in RWF?`,
            correctAnswer: rwf.toString(),
            options: shuffle([rwf.toString(), (rwf+100).toString(), (usd*1000).toString(), (rwf*2).toString()]),
            explanation: "Multiply USD by Rate."
        };
    }

    // Theory
    let bank = S4_ECON_TOPICS;
    if (prefs.grade === GradeLevel.S5) bank = S5_ECON_TOPICS;
    if (prefs.grade === GradeLevel.S6) bank = S6_ECON_TOPICS;

    const concept = pickRandom(bank);
    return {
        topic: concept.cat,
        difficulty: "Medium",
        questionText: isFr ? `Explication : ${concept.term}` : `Explain: ${concept.term}`,
        correctAnswer: concept.def,
        options: shuffle(bank.map(c => c.def).slice(0, 4)),
        explanation: ""
    };
};

// --- ENT GENERATOR ---

const generateEntQuestion = (prefs: UserPreferences): Partial<GeneratedQuestion> => {
    const isFr = prefs.language === Language.FR;
    const isCalcMode = prefs.questionType === QuestionType.CALCULATION;

    // Theory
    let bank = S4_ENT_TOPICS;
    if (prefs.grade === GradeLevel.S5) bank = S5_ENT_TOPICS;
    if (prefs.grade === GradeLevel.S6) bank = S6_ENT_TOPICS;

    if (isCalcMode) {
         // Generic Profit Calc
         const rev = 1000;
         const exp = 600;
         return {
             topic: "Finance",
             difficulty: "Easy",
             questionText: isFr ? "Revenu 1000, Dépense 600. Profit?" : "Revenue 1000, Expense 600. Profit?",
             correctAnswer: "400",
             options: shuffle(["400", "1600", "600", "200"]),
             explanation: "Rev - Exp"
         };
    }

    const concept = pickRandom(bank);
    return {
        topic: concept.cat,
        difficulty: "Medium",
        questionText: isFr ? `Concept : ${concept.term}` : `Concept: ${concept.term}`,
        correctAnswer: concept.def,
        options: shuffle(bank.map(c => c.def).slice(0, 4)),
        explanation: ""
    };
};

// --- MAIN ENTRY POINT ---

export const generateQuestions = async (prefs: UserPreferences): Promise<GeneratedQuestion[]> => {
  const questions: GeneratedQuestion[] = [];

  for (let i = 0; i < prefs.quantity; i++) {
    let baseQ: Partial<GeneratedQuestion> = {};

    switch (prefs.subject) {
      case Subject.MATHS:
        baseQ = generateMathQuestion(prefs);
        break;
      case Subject.COMPUTER_SCIENCE:
        baseQ = generateCSQuestion(prefs);
        break;
      case Subject.ECONOMICS:
        baseQ = generateEconomicsQuestion(prefs);
        break;
      case Subject.ENTREPRENEURSHIP:
        baseQ = generateEntQuestion(prefs);
        break;
      default:
        baseQ = generateCSQuestion(prefs);
    }

    questions.push({
      id: `${prefs.subject}-${i}-${Date.now()}-${Math.random()}`,
      questionText: baseQ.questionText || "Error",
      type: prefs.questionType, 
      options: baseQ.options || [],
      correctAnswer: baseQ.correctAnswer || "Error",
      explanation: baseQ.explanation || "See study notes for details.",
      topic: baseQ.topic || "General",
      difficulty: baseQ.difficulty || prefs.difficulty
    });
  }

  return questions;
};
