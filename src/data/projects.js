import recipesImage from "../assets/recipes.png";
import expenseTrackerImage from "../assets/expense-tracker.png";
const projects = [
  {
    name: "Just Recipes",
    description:
      "A modern recipe-sharing web application where users can discover recipes, create and manage their own recipes, save favorites, rate recipes, and maintain a public profile.",
    tech: ["React", "JavaScript", "Firebase"],
    image: recipesImage,
    live: "https://just-recipes-v2.netlify.app/",
    github: "https://github.com/Itzgabrael/just-recipes-v2",
  },
  {
    name: "LiteLife",
    description:
      "A health tips platform designed to help users discover, save, and explore useful health information across different categories.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    image: "/Litelife.png",
    live: "null",
    github: "null",
  },
  {
    name: "Expense Tracker",
    description: "A responsive personal finance dashboard that allows users to track their income, expenses, and budgets, while providing interactive visualizations, transaction filtering, and persistence of data using local storage.",
    tech: ["React", "JavaScript", "Vite", "Tailwind CSS", "Recharts", "Lucidchart"],
    image: expenseTrackerImage,
    live: "https://expense-tracker230.netlify.app/",
    github: "https://github.com/Itzgabrael/expense-tracker",
  }
];

export default projects;
