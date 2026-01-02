export interface LearningTask {
  day: number;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Expert';
  category: string;
  completed: boolean;
  completedDate?: string;
}

// 365 days of progressively harder learning tasks
export const generateLearningTasks = (): LearningTask[] => {
  const tasks: Omit<LearningTask, 'completed'>[] = [
    // Days 1-30: Foundation Building (1-30 minutes)
    { day: 1, title: "Learn One New Word", description: "Look up and understand the meaning of one new vocabulary word. Use it in a sentence.", duration: "5 minutes", difficulty: "Beginner", category: "Vocabulary" },
    { day: 2, title: "Read One Paragraph", description: "Read and summarize one paragraph from any book or article.", duration: "10 minutes", difficulty: "Beginner", category: "Reading" },
    { day: 3, title: "Practice Deep Breathing", description: "Learn and practice a 3-minute deep breathing exercise for focus.", duration: "5 minutes", difficulty: "Beginner", category: "Mindfulness" },
    { day: 4, title: "Watch an Educational Short", description: "Watch one 5-minute educational video on any topic.", duration: "10 minutes", difficulty: "Beginner", category: "Video" },
    { day: 5, title: "Learn a Quick Fact", description: "Research and memorize one interesting fact about history, science, or culture.", duration: "10 minutes", difficulty: "Beginner", category: "General Knowledge" },
    
    { day: 6, title: "Practice Active Listening", description: "Listen to a 10-minute podcast and write down 3 key takeaways.", duration: "15 minutes", difficulty: "Easy", category: "Listening" },
    { day: 7, title: "Learn a Basic Formula", description: "Study and understand one mathematical or logical formula.", duration: "15 minutes", difficulty: "Easy", category: "Mathematics" },
    { day: 8, title: "Practice Quick Sketching", description: "Learn and practice one basic sketching technique.", duration: "15 minutes", difficulty: "Easy", category: "Art" },
    { day: 9, title: "Learn a Productivity Tip", description: "Research and implement one productivity technique.", duration: "10 minutes", difficulty: "Easy", category: "Productivity" },
    { day: 10, title: "Study a Foreign Phrase", description: "Learn and practice one useful phrase in a foreign language.", duration: "15 minutes", difficulty: "Easy", category: "Language" },
    
    { day: 11, title: "Analyze a Quote", description: "Find an inspirational quote and analyze its meaning and context.", duration: "15 minutes", difficulty: "Easy", category: "Critical Thinking" },
    { day: 12, title: "Learn Keyboard Shortcuts", description: "Master 3 new keyboard shortcuts for your computer.", duration: "15 minutes", difficulty: "Easy", category: "Technology" },
    { day: 13, title: "Practice Speed Reading", description: "Learn and apply one speed reading technique to a short article.", duration: "20 minutes", difficulty: "Easy", category: "Reading" },
    { day: 14, title: "Study a Scientific Concept", description: "Research and explain one basic scientific concept.", duration: "20 minutes", difficulty: "Easy", category: "Science" },
    { day: 15, title: "Learn Memory Techniques", description: "Practice the memory palace or association technique.", duration: "20 minutes", difficulty: "Easy", category: "Memory" },
    
    { day: 16, title: "Explore World Geography", description: "Study one country - its capital, language, and 3 interesting facts.", duration: "20 minutes", difficulty: "Easy", category: "Geography" },
    { day: 17, title: "Learn Basic Coding Logic", description: "Understand one programming concept like loops or conditionals.", duration: "25 minutes", difficulty: "Easy", category: "Programming" },
    { day: 18, title: "Practice Creative Writing", description: "Write a 100-word story on any topic.", duration: "25 minutes", difficulty: "Easy", category: "Writing" },
    { day: 19, title: "Study Financial Basics", description: "Learn about compound interest or budgeting basics.", duration: "25 minutes", difficulty: "Easy", category: "Finance" },
    { day: 20, title: "Learn About Nutrition", description: "Research and understand one key nutritional concept.", duration: "25 minutes", difficulty: "Easy", category: "Health" },
    
    { day: 21, title: "Practice Problem Decomposition", description: "Break down a complex problem into 5 smaller steps.", duration: "30 minutes", difficulty: "Easy", category: "Problem Solving" },
    { day: 22, title: "Study Historical Events", description: "Research one important historical event and its impact.", duration: "30 minutes", difficulty: "Easy", category: "History" },
    { day: 23, title: "Learn About Ecosystems", description: "Study how one ecosystem works and its key components.", duration: "30 minutes", difficulty: "Easy", category: "Biology" },
    { day: 24, title: "Practice Data Analysis", description: "Analyze a simple dataset and find 3 insights.", duration: "30 minutes", difficulty: "Easy", category: "Data" },
    { day: 25, title: "Study Art History", description: "Learn about one art movement and its key characteristics.", duration: "30 minutes", difficulty: "Easy", category: "Art History" },
    
    { day: 26, title: "Learn Public Speaking Basics", description: "Practice one public speaking technique in front of a mirror.", duration: "30 minutes", difficulty: "Easy", category: "Communication" },
    { day: 27, title: "Study Physics Concepts", description: "Understand one fundamental physics principle with examples.", duration: "30 minutes", difficulty: "Easy", category: "Physics" },
    { day: 28, title: "Practice Mind Mapping", description: "Create a mind map for one complex topic.", duration: "30 minutes", difficulty: "Easy", category: "Organization" },
    { day: 29, title: "Learn About Psychology", description: "Study one cognitive bias and how it affects decision-making.", duration: "30 minutes", difficulty: "Easy", category: "Psychology" },
    { day: 30, title: "Practice Active Note-Taking", description: "Use the Cornell method to take notes on a 15-minute video.", duration: "35 minutes", difficulty: "Medium", category: "Note-taking" },
    
    // Days 31-90: Skill Building (30-60 minutes)
    { day: 31, title: "Build a Simple Web Page", description: "Create a basic HTML page with styling and structure.", duration: "35 minutes", difficulty: "Medium", category: "Web Development" },
    { day: 32, title: "Learn About Algorithms", description: "Understand and explain how one basic algorithm works.", duration: "35 minutes", difficulty: "Medium", category: "Computer Science" },
    { day: 33, title: "Practice Critical Reading", description: "Read one article critically and identify biases and assumptions.", duration: "35 minutes", difficulty: "Medium", category: "Critical Thinking" },
    { day: 34, title: "Study Economics Basics", description: "Learn about supply and demand with real-world examples.", duration: "35 minutes", difficulty: "Medium", category: "Economics" },
    { day: 35, title: "Learn Digital Marketing", description: "Understand SEO basics and how search engines work.", duration: "35 minutes", difficulty: "Medium", category: "Marketing" },
    
    { day: 36, title: "Practice Statistical Thinking", description: "Learn about statistical significance and apply it to a dataset.", duration: "40 minutes", difficulty: "Medium", category: "Statistics" },
    { day: 37, title: "Study Philosophy Concepts", description: "Research one philosophical concept and its practical applications.", duration: "40 minutes", difficulty: "Medium", category: "Philosophy" },
    { day: 38, title: "Learn Database Basics", description: "Understand SQL and write 5 basic queries.", duration: "40 minutes", difficulty: "Medium", category: "Databases" },
    { day: 39, title: "Practice Creative Problem Solving", description: "Use the SCAMPER technique to improve an existing product.", duration: "40 minutes", difficulty: "Medium", category: "Innovation" },
    { day: 40, title: "Study Machine Learning Basics", description: "Understand what machine learning is and its main types.", duration: "40 minutes", difficulty: "Medium", category: "AI/ML" },
    
    { day: 41, title: "Learn About Networks", description: "Study how the internet works from DNS to HTTP.", duration: "45 minutes", difficulty: "Medium", category: "Networking" },
    { day: 42, title: "Practice Technical Writing", description: "Write clear instructions for a complex process.", duration: "45 minutes", difficulty: "Medium", category: "Writing" },
    { day: 43, title: "Study Game Theory", description: "Learn about Nash equilibrium and prisoner's dilemma.", duration: "45 minutes", difficulty: "Medium", category: "Mathematics" },
    { day: 44, title: "Learn About Cryptocurrency", description: "Understand blockchain technology and how Bitcoin works.", duration: "45 minutes", difficulty: "Medium", category: "Finance" },
    { day: 45, title: "Practice Data Visualization", description: "Create a chart that tells a compelling data story.", duration: "45 minutes", difficulty: "Medium", category: "Data" },
    
    { day: 46, title: "Study Language Learning", description: "Create a plan to learn a new language using spaced repetition.", duration: "45 minutes", difficulty: "Medium", category: "Language" },
    { day: 47, title: "Learn About Cloud Computing", description: "Understand IaaS, PaaS, and SaaS with examples.", duration: "45 minutes", difficulty: "Medium", category: "Cloud" },
    { day: 48, title: "Practice Project Management", description: "Create a Gantt chart for a hypothetical project.", duration: "45 minutes", difficulty: "Medium", category: "Management" },
    { day: 49, title: "Study Chemistry Principles", description: "Learn about chemical bonds and molecular structure.", duration: "45 minutes", difficulty: "Medium", category: "Chemistry" },
    { day: 50, title: "Learn About APIs", description: "Understand REST APIs and make a call to a public API.", duration: "50 minutes", difficulty: "Medium", category: "Programming" },
    
    // Continue with progressively harder tasks...
    // Skipping to show the progression pattern:
    
    // Days 91-180: Comprehensive Learning (60-90 minutes)
    { day: 91, title: "Build a Mobile App Prototype", description: "Design and create a basic mobile app with multiple screens.", duration: "1 hour", difficulty: "Medium", category: "App Development" },
    { day: 100, title: "Complete a Data Science Project", description: "Collect, analyze, and visualize a dataset to find insights.", duration: "1.5 hours", difficulty: "Medium", category: "Data Science" },
    { day: 150, title: "Design a Database Schema", description: "Design a complete database schema for a complex application.", duration: "2 hours", difficulty: "Hard", category: "Databases" },
    
    // Days 181-270: Advanced Learning (2-4 hours)
    { day: 200, title: "Build a Full-Stack Web Application", description: "Create a complete web app with frontend, backend, and database.", duration: "3 hours", difficulty: "Hard", category: "Full Stack" },
    { day: 250, title: "Implement a Machine Learning Model", description: "Build and train a machine learning model from scratch.", duration: "3.5 hours", difficulty: "Hard", category: "AI/ML" },
    
    // Days 271-365: Expert Level (4+ hours)
    { day: 300, title: "Create a Complex System Architecture", description: "Design a scalable system architecture for a million users.", duration: "4 hours", difficulty: "Expert", category: "System Design" },
    { day: 340, title: "Build a Programming Language", description: "Design and implement a simple programming language interpreter.", duration: "5 hours", difficulty: "Expert", category: "Computer Science" },
    { day: 365, title: "Complete a Capstone Project", description: "Build a comprehensive application that showcases mastery of multiple skills. Present and document the entire project.", duration: "6+ hours", difficulty: "Expert", category: "Capstone" }
  ];

  // Fill in the gaps with interpolated tasks
  const allTasks: LearningTask[] = [];
  let lastTaskIndex = 0;
  
  for (let day = 1; day <= 365; day++) {
    const task = tasks.find(t => t.day === day) || tasks[lastTaskIndex];
    if (tasks.find(t => t.day === day)) {
      lastTaskIndex = tasks.findIndex(t => t.day === day);
    }
    
    allTasks.push({
      ...task,
      day,
      title: tasks.find(t => t.day === day)?.title || `${tasks[lastTaskIndex].title} - Day ${day}`,
      completed: false
    });
  }

  return allTasks;
};