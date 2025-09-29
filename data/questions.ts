import type { TriviaQuestion } from '../types';

export const questions: TriviaQuestion[] = [
  // Science
  {
    question: "What is the chemical symbol for water?",
    options: { A: "O2", B: "H2O", C: "CO2", D: "NaCl" },
    correctAnswer: "B",
    category: "Science",
    difficulty: "Easy",
  },
  {
    question: "How many planets are in our solar system?",
    options: { A: "7", B: "8", C: "9", D: "10" },
    correctAnswer: "B",
    category: "Science",
    difficulty: "Easy",
  },
  {
    question: "What part of the plant conducts photosynthesis?",
    options: { A: "Root", B: "Stem", C: "Flower", D: "Leaf" },
    correctAnswer: "D",
    category: "Science",
    difficulty: "Easy",
  },
  {
    question: "What is the powerhouse of the cell?",
    options: { A: "Nucleus", B: "Ribosome", C: "Mitochondrion", D: "Golgi apparatus" },
    correctAnswer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    question: "What is the speed of light in a vacuum?",
    options: { A: "299,792,458 m/s", B: "150,000,000 m/s", C: "350,523,111 m/s", D: "421,832,948 m/s" },
    correctAnswer: "A",
    category: "Science",
    difficulty: "Medium",
  },
  {
    question: "Which of these is a noble gas?",
    options: { A: "Nitrogen", B: "Oxygen", C: "Helium", D: "Carbon" },
    correctAnswer: "C",
    category: "Science",
    difficulty: "Medium",
  },
  {
    question: "What is the most abundant element in the Earth's crust?",
    options: { A: "Iron", B: "Silicon", C: "Aluminum", D: "Oxygen" },
    correctAnswer: "D",
    category: "Science",
    difficulty: "Hard",
  },
  {
    question: "What is the name of the process where a solid turns directly into a gas?",
    options: { A: "Evaporation", B: "Condensation", C: "Sublimation", D: "Deposition" },
    correctAnswer: "C",
    category: "Science",
    difficulty: "Hard",
  },
  
  // History
  {
    question: "Who was the first President of the United States?",
    options: { A: "Abraham Lincoln", B: "Thomas Jefferson", C: "George Washington", D: "John Adams" },
    correctAnswer: "C",
    category: "History",
    difficulty: "Easy",
  },
    {
    question: "In which city were the ancient Olympic Games held?",
    options: { A: "Rome", B: "Athens", C: "Sparta", D: "Olympia" },
    correctAnswer: "D",
    category: "History",
    difficulty: "Easy",
  },
  {
    question: "In what year did the Titanic sink?",
    options: { A: "1905", B: "1912", C: "1918", D: "1923" },
    correctAnswer: "B",
    category: "History",
    difficulty: "Medium",
  },
   {
    question: "Who discovered penicillin?",
    options: { A: "Marie Curie", B: "Alexander Fleming", C: "Louis Pasteur", D: "Isaac Newton" },
    correctAnswer: "B",
    category: "History",
    difficulty: "Medium",
  },
  {
    question: "The Magna Carta was signed in what year?",
    options: { A: "1066", B: "1215", C: "1492", D: "1776" },
    correctAnswer: "B",
    category: "History",
    difficulty: "Hard",
  },
   {
    question: "The Battle of Hastings in 1066 was fought in which country?",
    options: { A: "France", B: "Germany", C: "England", D: "Scotland" },
    correctAnswer: "C",
    category: "History",
    difficulty: "Hard",
  },

  // Movies
  {
    question: "Which movie features the character 'Dory'?",
    options: { A: "Toy Story", B: "Finding Nemo", C: "Shrek", D: "The Lion King" },
    correctAnswer: "B",
    category: "Movies",
    difficulty: "Easy",
  },
  {
    question: "What is the name of the wizard in 'The Lord of the Rings'?",
    options: { A: "Dumbledore", B: "Merlin", C: "Voldemort", D: "Gandalf" },
    correctAnswer: "D",
    category: "Movies",
    difficulty: "Easy",
  },
  {
    question: "Which movie won the first-ever Academy Award for Best Picture?",
    options: { A: "The Jazz Singer", B: "Metropolis", C: "Wings", D: "Sunrise" },
    correctAnswer: "C",
    category: "Movies",
    difficulty: "Medium",
  },
  {
    question: "In 'Star Wars', what is the name of Han Solo's ship?",
    options: { A: "Starship Enterprise", B: "Serenity", C: "Millennium Falcon", D: "TARDIS" },
    correctAnswer: "C",
    category: "Movies",
    difficulty: "Medium",
  },
  {
    question: "In the movie 'Blade Runner', what is the name of the corporation that creates the replicants?",
    options: { A: "Cyberdyne Systems", B: "Tyrell Corporation", C: "Weyland-Yutani", D: "Omni Consumer Products" },
    correctAnswer: "B",
    category: "Movies",
    difficulty: "Hard",
  },
    {
    question: "Who directed the 1994 film 'Pulp Fiction'?",
    options: { A: "Steven Spielberg", B: "Martin Scorsese", C: "Quentin Tarantino", D: "James Cameron" },
    correctAnswer: "C",
    category: "Movies",
    difficulty: "Hard",
  },

  // Music
  {
    question: "Who is known as the 'King of Pop'?",
    options: { A: "Elvis Presley", B: "Michael Jackson", C: "Freddie Mercury", D: "Elton John" },
    correctAnswer: "B",
    category: "Music",
    difficulty: "Easy",
  },
  {
    question: "How many strings does a standard guitar have?",
    options: { A: "4", B: "5", C: "6", D: "7" },
    correctAnswer: "C",
    category: "Music",
    difficulty: "Easy",
  },
  {
    question: "Which Beatles album was released last?",
    options: { A: "Abbey Road", B: "Sgt. Pepper's Lonely Hearts Club Band", C: "The White Album", D: "Let It Be" },
    correctAnswer: "D",
    category: "Music",
    difficulty: "Medium",
  },
  {
    question: "What is the best-selling album of all time?",
    options: { A: "The Dark Side of the Moon", B: "Back in Black", C: "Thriller", D: "Hotel California" },
    correctAnswer: "C",
    category: "Music",
    difficulty: "Hard",
  },

  // Geography
  {
    question: "What is the capital of France?",
    options: { A: "London", B: "Berlin", C: "Paris", D: "Madrid" },
    correctAnswer: "C",
    category: "Geography",
    difficulty: "Easy",
  },
  {
    question: "Which continent is the largest by land area?",
    options: { A: "Africa", B: "North America", C: "Asia", D: "Europe" },
    correctAnswer: "C",
    category: "Geography",
    difficulty: "Easy",
  },
  {
    question: "What is the longest river in the world?",
    options: { A: "Amazon River", B: "Nile River", C: "Yangtze River", D: "Mississippi River" },
    correctAnswer: "B",
    category: "Geography",
    difficulty: "Medium",
  },
  {
    question: "Mount Kilimanjaro is located in which country?",
    options: { A: "Kenya", B: "Ethiopia", C: "Tanzania", D: "Uganda" },
    correctAnswer: "C",
    category: "Geography",
    difficulty: "Hard",
  },
];
