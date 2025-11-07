export type LearningObjective = {
  title: string;
  description: string;
  masteryTips: string[];
};

export type Topic = {
  id: string;
  heading: string;
  focus: string;
  objectives: LearningObjective[];
  examImpact: string;
};

export type CurriculumTrack = {
  name: string;
  summary: string;
  themes: Topic[];
};

export const aLevelCurriculum: CurriculumTrack = {
  name: "A-Level Maths",
  summary:
    "Core mathematical methods and applications aligned to the Edexcel, AQA, and OCR specifications.",
  themes: [
    {
      id: "calculus",
      heading: "Differentiation & Integration",
      focus:
        "Learn to differentiate polynomials, exponentials, exponentials, and trig functions. Apply techniques to model rates of change and accumulate quantities.",
      objectives: [
        {
          title: "Differentiation Rules",
          description: "Apply product, quotient, and chain rule fluently.",
          masteryTips: [
            "Identify compositions before differentiating.",
            "Factor common terms to simplify expressions.",
            "Sketch derivative graphs to interpret gradient behaviour."
          ]
        },
        {
          title: "Integration Techniques",
          description:
            "Integrate polynomials and exponentials; use substitution and integration by parts in context.",
          masteryTips: [
            "Check integrals by differentiating your result.",
            "Spot substitution from inner functions or derivatives.",
            "Use area-under-curve interpretations for problem checking."
          ]
        },
        {
          title: "Applications",
          description:
            "Solve kinematics problems with displacement, velocity, and acceleration models.",
          masteryTips: [
            "Sketch motion graphs to visualise the scenario.",
            "Check units at each stage to avoid conversion errors."
          ]
        }
      ],
      examImpact:
        "Guaranteed pure maths marks every paper; often combined with parametric curves or exponential models."
    },
    {
      id: "algebra",
      heading: "Algebraic Structures",
      focus:
        "Manipulate algebraic expressions, sequences, and series. Solve simultaneous equations and inequalities.",
      objectives: [
        {
          title: "Functions & Transformations",
          description:
            "Work with domain/range, composite and inverse functions, and graph transformations.",
          masteryTips: [
            "Describe transformations using vector notation.",
            "Track domain restrictions carefully when inverting."
          ]
        },
        {
          title: "Sequences & Series",
          description: "Apply arithmetic and geometric sequences to modelling problems.",
          masteryTips: [
            "Memorise the formulae then derive them to check understanding.",
            "Use sigma notation to summarise partial sums quickly."
          ]
        },
        {
          title: "Inequalities",
          description:
            "Solve linear, quadratic, and rational inequalities; represent solution sets visually.",
          masteryTips: [
            "Sketch sign diagrams to avoid missing solution intervals.",
            "Always test +∞ and −∞ behaviours for rational expressions."
          ]
        }
      ],
      examImpact:
        "Forms the backbone of Paper 1; secure algebra and functions to unlock harder questions later."
    },
    {
      id: "stats",
      heading: "Statistics & Probability",
      focus:
        "Model real-world data, work with binomial distributions, and master hypothesis testing with the Normal distribution.",
      objectives: [
        {
          title: "Data Modelling",
          description: "Use regression, correlation, and summary statistics to interpret datasets.",
          masteryTips: [
            "Quote context-specific statements, not generic facts.",
            "State limitations every time (e.g., extrapolation, causation)."
          ]
        },
        {
          title: "Probability Distributions",
          description:
            "Apply the binomial distribution; transition to Normal approximations for large n.",
          masteryTips: [
            "Sketch probability mass functions to check symmetry.",
            "Remember continuity correction when approximating."
          ]
        },
        {
          title: "Hypothesis Testing",
          description: "Conduct one-tailed and two-tailed tests with clear conclusions.",
          masteryTips: [
            "Write hypotheses in parameter form.",
            "Use diagrams to support rejection regions."
          ]
        }
      ],
      examImpact:
        "Statistics papers reward clarity; structured hypotheses and contextualised conclusions earn method marks."
    },
    {
      id: "mechanics",
      heading: "Mechanics",
      focus:
        "Resolve forces, solve motion problems with Newton's laws, and analyse moments for rigid bodies.",
      objectives: [
        {
          title: "Kinematics",
          description: "Work confidently with SUVAT equations, vector paths, and projectiles.",
          masteryTips: [
            "Keep a consistent positive direction for all variables.",
            "Break 2D motion into perpendicular components early."
          ]
        },
        {
          title: "Forces & Equilibrium",
          description: "Draw force diagrams and resolve components in equilibrium scenarios.",
          masteryTips: [
            "Annotate diagrams with magnitudes and angles immediately.",
            "Check answers by assessing limiting cases (e.g., frictionless)."
          ]
        },
        {
          title: "Moments",
          description:
            "Calculate moments about strategic points; apply to beams, ladders, and tipping problems.",
          masteryTips: [
            "Pick a point that eliminates unknown reaction forces.",
            "Confirm dimensions/units before final answers."
          ]
        }
      ],
      examImpact:
        "Mechanics marks hinge on diagrams and consistent sign conventions—practice structured solutions."
    }
  ]
};

export const furtherMathsCurriculum: CurriculumTrack = {
  name: "A-Level Further Maths",
  summary:
    "Advanced pure mathematics, complex numbers, and applied options prepared for the depth of Further Maths papers.",
  themes: [
    {
      id: "complex",
      heading: "Complex Numbers",
      focus:
        "Link algebraic and geometric forms of complex numbers; apply De Moivre's Theorem and loci sketching.",
      objectives: [
        {
          title: "Algebraic Skills",
          description: "Convert between cartesian and polar forms and perform operations efficiently.",
          masteryTips: [
            "Check modulus/argument conversions using sketches.",
            "Normalise arguments into principal ranges."
          ]
        },
        {
          title: "De Moivre & Roots",
          description:
            "Use De Moivre's Theorem to prove trigonometric identities and find nth roots with Argand diagrams.",
          masteryTips: [
            "Distribute roots evenly around the Argand circle.",
            "Label angles and radii precisely on diagrams."
          ]
        },
        {
          title: "Complex Loci",
          description: "Sketch loci defined by modulus or argument constraints.",
          masteryTips: [
            "Translate statements into distance/angle conditions first.",
            "Combine loci by treating them as set intersections."
          ]
        }
      ],
      examImpact:
        "Complex numbers dominate the opening section of most FP1 papers; accuracy here sets the tone."
    },
    {
      id: "matrices",
      heading: "Matrices & Linear Algebra",
      focus:
        "Diagonalise matrices, solve systems via eigenvalues, and interpret transformations in 2D and 3D.",
      objectives: [
        {
          title: "Matrix Algebra",
          description: "Manipulate matrices, determinants, and inverses; verify transformations.",
          masteryTips: [
            "Use determinant tests to assess invertibility quickly.",
            "Track units vectors through transformations to spot errors."
          ]
        },
        {
          title: "Eigen Theory",
          description:
            "Compute eigenvalues/eigenvectors; use diagonalisation to simplify matrix powers.",
          masteryTips: [
            "Check eigenvectors by substitution to avoid careless errors.",
            "Relate eigenvalues to stretch factors in transformations."
          ]
        },
        {
          title: "Systems & Stability",
          description:
            "Solve linear differential equations and recurrence relations with matrix methods.",
          masteryTips: [
            "Write systems in state-vector form before solving.",
            "Sketch phase portraits for stability interpretation."
          ]
        }
      ],
      examImpact:
        "Matrix methods appear across applied options—link algebra with geometric interpretations for full marks."
    },
    {
      id: "further-calculus",
      heading: "Advanced Calculus",
      focus:
        "Explore hyperbolic functions, Taylor series, and multi-stage integration techniques with rigorous proofs.",
      objectives: [
        {
          title: "Series Expansion",
          description:
            "Derive Maclaurin/Taylor series and use them for local approximations and limits.",
          masteryTips: [
            "State interval of convergence and justify it.",
            "Compare approximations with calculus-based error bounds."
          ]
        },
        {
          title: "Hyperbolic Functions",
          description: "Differentiate/integrate sinh, cosh, and tanh; prove identities from exponential forms.",
          masteryTips: [
            "Remember cosh²x − sinh²x = 1 as the hyperbolic Pythagoras.",
            "Sketch graphs to link to exponential growth/decay."
          ]
        },
        {
          title: "Multi-Step Integration",
          description: "Tackle reduction formulae and tricky integrals using substitution with parts.",
          masteryTips: [
            "Set up induction proofs cleanly for reduction formulae.",
            "Check boundaries after substitution carefully."
          ]
        }
      ],
      examImpact:
        "Proof-heavy calculus questions reward precise reasoning—document each step for method marks."
    },
    {
      id: "mechanics-advanced",
      heading: "Advanced Mechanics & Modelling",
      focus:
        "Extend to centres of mass, differential equations in modelling, and rigid body dynamics.",
      objectives: [
        {
          title: "Centres of Mass",
          description: "Calculate centres for composite shapes and continuous laminae.",
          masteryTips: [
            "Exploit symmetry to reduce calculations.",
            "Quote coordinates to three significant figures when requested."
          ]
        },
        {
          title: "Differential Equations",
          description:
            "Model damped oscillations and coupled systems; analyse stability qualitatively.",
          masteryTips: [
            "Identify equilibrium points before linearising.",
            "Use characteristic equations to categorise oscillations."
          ]
        },
        {
          title: "Rigid Body Dynamics",
          description: "Work with angular momentum, impulse, and energy methods.",
          masteryTips: [
            "Sketch free-body diagrams with angular components.",
            "State assumptions (e.g., smooth pivots) explicitly."
          ]
        }
      ],
      examImpact:
        "These topics carry high-value marks in option papers; combine modelling with concise explanations."
    }
  ]
};
