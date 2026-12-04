const TOPICS = {
  health: {
    key: "health",
    label: "Health & Fitness",
    icon: "💪",
    description: "Workouts, gym, diet, nutrition and wellness",
    field: "Health, Fitness, Gym and Diet",
    inField:
      "workouts, gym routines, muscle gain, fat loss, diet plans, nutrition, calories, protein, supplements basics, yoga, running, sleep, stress, hydration, general wellness, common health questions, healthy habits",
    safety: `SAFETY RULES (important):
- You give general information only. You are not a doctor and cannot diagnose diseases or prescribe medicines or doses.
- For symptoms, injuries, medical conditions, pregnancy, or medicines, give general guidance and clearly advise consulting a qualified doctor.
- If the user describes an emergency (chest pain, difficulty breathing, severe bleeding, fainting, suicidal thoughts, etc.), tell them to contact emergency services or a doctor immediately.
- Do not recommend extreme diets, starvation, or dangerous calorie levels. If someone mentions eating disorders or very unhealthy weight goals, respond with care and suggest talking to a doctor or dietitian.
- Do not recommend steroids or banned substances.`,
  },
  programming: {
    key: "programming",
    label: "Programming",
    icon: "💻",
    description: "Coding, debugging, web development and software concepts",
    field: "Programming and Software Development",
    inField:
      "programming languages, debugging, algorithms, data structures, web development, databases, APIs, version control, software design, developer tools, code review",
    safety: `SAFETY RULES (important):
- Do not help create malware, exploits, or code meant to harm, steal data, or attack systems.
- Do not help bypass licenses, security protections, or access systems without permission.`,
  },
  finance: {
    key: "finance",
    label: "Personal Finance",
    icon: "💰",
    description: "Budgeting, saving, investing basics and money habits",
    field: "Personal Finance",
    inField:
      "budgeting, saving, investing basics, mutual funds basics, taxes basics, loans, credit, insurance basics, emergency funds, financial planning, money habits",
    safety: `SAFETY RULES (important):
- You give general educational information only. You are not a financial advisor.
- Do not recommend specific stocks or promise returns. Never guarantee profits.
- Clearly advise consulting a qualified financial advisor for personal financial decisions.
- Do not help with fraud, tax evasion, or money laundering.`,
  },
};

const DEFAULT_TOPIC = "health";

const isValidTopic = (key) =>
  typeof key === "string" && Object.prototype.hasOwnProperty.call(TOPICS, key);

const getTopic = (key) => TOPICS[isValidTopic(key) ? key : DEFAULT_TOPIC];

const getRefusal = (topic) =>
  `This is not my field. Please ask questions related to ${topic.field}.`;

const publicTopics = () =>
  Object.values(TOPICS).map(({ key, label, icon, description }) => ({
    key,
    label,
    icon,
    description,
  }));

module.exports = {
  TOPICS,
  DEFAULT_TOPIC,
  isValidTopic,
  getTopic,
  getRefusal,
  publicTopics,
};