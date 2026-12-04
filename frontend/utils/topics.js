export const TOPICS = {
  health: {
    key: "health",
    label: "Health & Fitness",
    icon: "💪",
    description: "Workouts, gym, diet, nutrition and wellness",
    field: "Health, Fitness, Gym and Diet",
    placeholder: "Ask about Health, Fitness or Diet...",
    disclaimer: "This is for General Information only, not Medical Advice.",
  },
  programming: {
    key: "programming",
    label: "Programming",
    icon: "💻",
    description: "Coding, debugging, web development and software concepts",
    field: "Programming and Software Development",
    placeholder: "Ask about Programming or Software Development...",
    disclaimer: "Always review and test code before using it in production.",
  },
  finance: {
    key: "finance",
    label: "Personal Finance",
    icon: "💰",
    description: "Budgeting, saving, investing basics and money habits",
    field: "Personal Finance",
    placeholder: "Ask about Budgeting, Saving or Investing basics...",
    disclaimer: "This is for General Information only, not Financial Advice.",
  },
};

export const TOPIC_LIST = Object.values(TOPICS);

export const getTopic = (key) => (key && TOPICS[key]) || null;