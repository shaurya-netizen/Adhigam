import { useState, useEffect } from 'react';

// Extended data with more content
const USERS = {
  students: [
    { id: 1, username: 'student1', password: 'pass123', name: 'Rahul Sharma', grade: 4, avatar: '👦', points: 250, badges: ['Math Star', 'Quick Learner'] },
    { id: 2, username: 'student2', password: 'pass123', name: 'Priya Gupta', grade: 3, avatar: '👧', points: 180, badges: ['Science Explorer'] },
    { id: 3, username: 'student3', password: 'pass123', name: 'Aman Singh', grade: 5, avatar: '👦', points: 320, badges: ['All Rounder', 'Perfect Score'] },
  ],
  teachers: [
    { id: 1, username: 'teacher1', password: 'teach123', name: 'Mrs. Sunita Verma', subjects: ['Mathematics', 'Science'] },
    { id: 2, username: 'teacher2', password: 'teach123', name: 'Mr. Rajesh Kumar', subjects: ['English', 'Hindi'] },
  ]
};

const SUBJECTS = [
  { id: 1, name: 'Mathematics', icon: '🔢', color: 'from-blue-400 to-blue-600', description: 'Numbers, shapes, and problem solving' },
  { id: 2, name: 'English', icon: '📚', color: 'from-purple-400 to-purple-600', description: 'Reading, writing, and language skills' },
  { id: 3, name: 'Science', icon: '🔬', color: 'from-green-400 to-green-600', description: 'Explore the world around us' },
  { id: 4, name: 'Hindi', icon: '🇮🇳', color: 'from-orange-400 to-orange-600', description: 'हमारी राष्ट्रभाषा सीखें' },
  { id: 5, name: 'Social Studies', icon: '🌍', color: 'from-red-400 to-red-600', description: 'History, geography, and culture' },
  { id: 6, name: 'Art & Craft', icon: '🎨', color: 'from-pink-400 to-pink-600', description: 'Express your creativity' },
];

// Extended quiz data with difficulty levels
const QUIZZES = {
  1: { // Mathematics
    name: 'Mathematics Quiz',
    levels: {
      easy: [
        { id: 1, question: 'What is 5 + 3?', options: ['6', '7', '8', '9'], correct: 2, points: 10 },
        { id: 2, question: 'What is 12 - 4?', options: ['6', '7', '8', '9'], correct: 2, points: 10 },
        { id: 3, question: 'What is 3 × 4?', options: ['10', '11', '12', '13'], correct: 2, points: 10 },
      ],
      medium: [
        { id: 4, question: 'What is 15 ÷ 3?', options: ['3', '4', '5', '6'], correct: 2, points: 15 },
        { id: 5, question: 'What is 7 + 6?', options: ['12', '13', '14', '15'], correct: 1, points: 15 },
        { id: 6, question: 'What is 25 - 17?', options: ['6', '7', '8', '9'], correct: 2, points: 15 },
      ],
      hard: [
        { id: 7, question: 'What is 45 ÷ 9?', options: ['3', '4', '5', '6'], correct: 2, points: 20 },
        { id: 8, question: 'What is 8 × 7?', options: ['54', '56', '58', '60'], correct: 1, points: 20 },
        { id: 9, question: 'What is 100 - 37?', options: ['61', '62', '63', '64'], correct: 2, points: 20 },
      ]
    }
  },
  2: { // English
    name: 'English Quiz',
    levels: {
      easy: [
        { id: 1, question: 'Which is a noun?', options: ['Run', 'Cat', 'Happy', 'Quickly'], correct: 1, points: 10 },
        { id: 2, question: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childes', 'Child'], correct: 1, points: 10 },
        { id: 3, question: 'Which word rhymes with "cat"?', options: ['Dog', 'Hat', 'Bird', 'Fish'], correct: 1, points: 10 },
      ],
      medium: [
        { id: 4, question: 'What is the opposite of "hot"?', options: ['Warm', 'Cool', 'Cold', 'Freeze'], correct: 2, points: 15 },
        { id: 5, question: 'Which is a verb?', options: ['Book', 'Red', 'Jump', 'Table'], correct: 2, points: 15 },
        { id: 6, question: 'Complete: "The sun ___ in the east"', options: ['rise', 'rises', 'risen', 'rising'], correct: 1, points: 15 },
      ],
      hard: [
        { id: 7, question: 'Which is an adjective?', options: ['Quickly', 'Beautiful', 'Running', 'Jumped'], correct: 1, points: 20 },
        { id: 8, question: 'What is the past tense of "swim"?', options: ['Swimmed', 'Swam', 'Swimming', 'Swum'], correct: 1, points: 20 },
      ]
    }
  },
  3: { // Science
    name: 'Science Quiz',
    levels: {
      easy: [
        { id: 1, question: 'How many legs does a spider have?', options: ['6', '8', '10', '12'], correct: 1, points: 10 },
        { id: 2, question: 'What do plants need to make food?', options: ['Water only', 'Sunlight only', 'Soil only', 'Water, sunlight and air'], correct: 3, points: 10 },
      ],
      medium: [
        { id: 3, question: 'Which planet is closest to the Sun?', options: ['Earth', 'Mars', 'Mercury', 'Venus'], correct: 2, points: 15 },
        { id: 4, question: 'What gas do we breathe in?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], correct: 1, points: 15 },
      ],
      hard: [
        { id: 5, question: 'How many bones are in the human body?', options: ['106', '206', '306', '406'], correct: 1, points: 20 },
        { id: 6, question: 'What is the largest organ in the human body?', options: ['Heart', 'Brain', 'Skin', 'Liver'], correct: 2, points: 20 },
      ]
    }
  },
  4: { // Hindi
    name: 'Hindi Quiz',
    levels: {
      easy: [
        { id: 1, question: 'कौन सा स्वर है?', options: ['क', 'अ', 'च', 'द'], correct: 1, points: 10 },
        { id: 2, question: '"बिल्ली" का अर्थ क्या है?', options: ['Dog', 'Cat', 'Bird', 'Fish'], correct: 1, points: 10 },
      ],
      medium: [
        { id: 3, question: 'हिंदी में कितने स्वर होते हैं?', options: ['10', '11', '12', '13'], correct: 1, points: 15 },
        { id: 4, question: '"पानी" का पर्यायवाची क्या है?', options: ['जल', 'अग्नि', 'वायु', 'पृथ्वी'], correct: 0, points: 15 },
      ],
      hard: [
        { id: 5, question: '"सूरज" का विलोम क्या है?', options: ['चाँद', 'तारा', 'रात', 'अंधकार'], correct: 0, points: 20 },
      ]
    }
  },
  5: { // Social Studies
    name: 'Social Studies Quiz',
    levels: {
      easy: [
        { id: 1, question: 'What is the capital of India?', options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'], correct: 1, points: 10 },
        { id: 2, question: 'Which river is called "Ganga" in Hindi?', options: ['Yamuna', 'Ganges', 'Narmada', 'Brahmaputra'], correct: 1, points: 10 },
      ],
      medium: [
        { id: 3, question: 'How many states are there in India?', options: ['28', '29', '30', '31'], correct: 0, points: 15 },
        { id: 4, question: 'Who is known as the "Father of the Nation"?', options: ['Nehru', 'Gandhi', 'Patel', 'Bose'], correct: 1, points: 15 },
      ],
      hard: [
        { id: 5, question: 'What is the national bird of India?', options: ['Eagle', 'Peacock', 'Parrot', 'Crow'], correct: 1, points: 20 },
      ]
    }
  },
  6: { // Art & Craft
    name: 'Art & Craft Quiz',
    levels: {
      easy: [
        { id: 1, question: 'What are the primary colors?', options: ['Red, Blue, Yellow', 'Red, Green, Blue', 'Orange, Purple, Green', 'Black, White, Gray'], correct: 0, points: 10 },
        { id: 2, question: 'What do you get when you mix red and yellow?', options: ['Green', 'Orange', 'Purple', 'Brown'], correct: 1, points: 10 },
      ],
      medium: [
        { id: 3, question: 'Which tool is used for painting?', options: ['Scissors', 'Brush', 'Ruler', 'Eraser'], correct: 1, points: 15 },
      ]
    }
  }
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [difficulty, setDifficulty] = useState('easy');
  const [totalPoints, setTotalPoints] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [showReward, setShowReward] = useState(false);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);

  // Timer for quiz
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;
    
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Login function
  const handleLogin = (username, password, type) => {
    const users = USERS[type];
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      setUserType(type);
      setCurrentView(type === 'students' ? 'dashboard-student' : 'dashboard-teacher');
      if (type === 'students') {
        setTotalPoints(user.points || 0);
      }
      return true;
    }
    return false;
  };

  // Start quiz with difficulty
  const startQuiz = (subjectId, level = 'easy') => {
    setSelectedSubject(subjectId);
    setDifficulty(level);
    const quiz = QUIZZES[subjectId];
    if (quiz && quiz.levels && quiz.levels[level]) {
      setCurrentQuiz({
        name: quiz.name,
        questions: quiz.levels[level]
      });
      setCurrentQuestion(0);
      setUserAnswers([]);
      setTimeLeft(60); // 60 seconds timer
      setCurrentView('quiz');
    }
  };

  // Handle answer selection
  const handleAnswer = (answerIndex) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setUserAnswers(newAnswers);

    if (currentQuestion < currentQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed, calculate score
      let score = 0;
      let earnedPoints = 0;
      newAnswers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].correct) {
          score++;
          earnedPoints += currentQuiz.questions[index].points;
        }
      });
      
      const result = {
        studentId: currentUser.id,
        studentName: currentUser.name,
        subject: SUBJECTS.find(s => s.id === selectedSubject).name,
        score: score,
        total: currentQuiz.questions.length,
        date: new Date().toLocaleDateString(),
        percentage: Math.round((score / currentQuiz.questions.length) * 100),
        points: earnedPoints,
        difficulty: difficulty,
        timeSpent: 60 - timeLeft
      };
      
      setQuizResults([...quizResults, result]);
      setTotalPoints(totalPoints + earnedPoints);
      
      // Check for achievements
      if (result.percentage === 100) {
        setAchievements([...achievements, '🏆 Perfect Score!']);
        setShowReward(true);
      }
      if (result.percentage >= 80) {
        setStreak(streak + 1);
      } else {
        setStreak(0);
      }
      
      setCurrentView('result');
      setTimeLeft(null);
    }
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
    setUserType(null);
    setCurrentView('home');
    setSelectedSubject(null);
    setCurrentQuiz(null);
    setTimeLeft(null);
  };

  // Home Page Component
  const HomePage = () => (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Main Content */}
      <div className="bg-gradient-to-br from-orange-100 via-white to-green-100 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full text-center relative z-10 border-2 border-orange-200">
        <div className="mb-8">
          {/* Animated Logo */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="h-24 w-32 bg-gradient-to-r from-blue-400 to-green-400 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform hover:scale-105 transition-transform">
                अधिगम
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1 animate-pulse">
                <span className="text-xs">✨</span>
              </div>
            </div>
          </div>
          
          {/* Tagline */}
          <div className="mb-4">
            <p className="text-orange-700 text-lg font-bold italic animate-pulse">
              "Adhigam De Naal, Seekhna Hua Aasan"
            </p>
            <p className="text-green-600 text-sm font-medium mt-1">
              अधिगम दे नाल, सीखना हुआ आसान
            </p>
          </div>
          
          <p className="text-orange-700 text-lg font-medium">Interactive Education Platform</p>
          <div className="flex justify-center gap-2 mt-2">
            <span className="text-sm bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              📚 For Grades 1-6
            </span>
            <span className="text-sm bg-green-50 px-3 py-1 rounded-full border border-green-200">
              🎮 Gamified Learning
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setCurrentView("login-student")}
            className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg border-2 border-orange-300 hover:border-orange-400 relative overflow-hidden group"
          >
            <span className="relative z-10">🎓 Student Portal</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </button>

          <button
            onClick={() => setCurrentView("login-teacher")}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg border-2 border-green-300 hover:border-green-400 relative overflow-hidden group"
          >
            <span className="relative z-10">👨‍🏫 Teacher Portal</span>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-green-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </button>
        </div>

        <div className="mt-6 text-xs text-gray-600">
          <p>© 2024 Adhigam Educational Platform</p>
          <p>Made with ❤️ in India</p>
        </div>
      </div>
    </div>
  );

  // Login Component
  const LoginPage = ({ type }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = () => {
      if (handleLogin(username, password, type)) {
        setError('');
      } else {
        setError('Invalid credentials! Please try again.');
      }
    };

    const demoCredentials = type === 'students' 
      ? { username: 'student1', password: 'pass123' }
      : { username: 'teacher1', password: 'teach123' };

    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-gradient-to-br from-sky-200 via-blue-300 to-blue-400">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 max-w-md w-full border border-white/30">
          <h2 className="text-2xl font-bold text-sky-800 mb-6 text-center">
            {type === 'students' ? '🎓 Student Login' : '👨‍🏫 Teacher Login'}
          </h2>
          
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 pl-10 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white/80"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              />
              <span className="absolute left-3 top-3.5 text-sky-500">👤</span>
            </div>
            
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 pr-10 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white/80"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              />
              <span className="absolute left-3 top-3.5 text-sky-500">🔒</span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-sky-500 hover:text-sky-700"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg">
                {error}
              </div>
            )}
            
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold py-3 rounded-lg transition duration-300 shadow-lg transform hover:scale-105"
            >
              Login
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-sky-50/80 rounded-lg">
            <p className="text-sm text-sky-700 font-semibold mb-2">Demo Credentials:</p>
            <p className="text-sm text-sky-600">Username: {demoCredentials.username}</p>
            <p className="text-sm text-sky-600">Password: {demoCredentials.password}</p>
          </div>
          
          <button
            onClick={() => setCurrentView('home')}
            className="w-full mt-4 text-sky-600 hover:text-sky-800 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  };
  const StudentDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">

          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{currentUser.avatar}</div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  Welcome back, {currentUser.name}!
                </h2>
                <p className="text-gray-600">Grade {currentUser.grade} Student</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
            >
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl p-4 text-white">
              <div className="text-2xl mb-2">🏆</div>
              <div className="text-2xl font-bold">{totalPoints}</div>
              <div className="text-sm">Total Points</div>
            </div>
            <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-xl p-4 text-white">
              <div className="text-2xl mb-2">🔥</div>
              <div className="text-2xl font-bold">{streak}</div>
              <div className="text-sm">Day Streak</div>
            </div>
            <div className="bg-gradient-to-r from-purple-400 to-purple-500 rounded-xl p-4 text-white">
              <div className="text-2xl mb-2">📚</div>
              <div className="text-2xl font-bold">{quizResults.length}</div>
              <div className="text-sm">Quizzes Taken</div>
            </div>
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-4 text-white">
              <div className="text-2xl mb-2">🎖️</div>
              <div className="text-2xl font-bold">{currentUser.badges?.length || 0}</div>
              <div className="text-sm">Badges Earned</div>
            </div>
          </div>

          {currentUser.badges && currentUser.badges.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Your Badges</h3>
              <div className="flex gap-3">
                {currentUser.badges.map((badge, index) => (
                  <div key={index} className="bg-yellow-100 px-4 py-2 rounded-full border-2 border-yellow-300">
                    <span className="text-sm font-semibold">🏅 {badge}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => setCurrentView('subjects')}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-6 px-4 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-3xl mb-2">📖</div>
              <div className="text-lg">Start Learning</div>
            </button>
            <button
              onClick={() => setCurrentView('progress')}
              className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-bold py-6 px-4 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-3xl mb-2">📊</div>
              <div className="text-lg">View Progress</div>
            </button>
            <button
              onClick={() => setCurrentView('leaderboard')}
              className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-bold py-6 px-4 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-3xl mb-2">🏅</div>
              <div className="text-lg">Leaderboard</div>
            </button>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
            {quizResults.length > 0 ? (
              <div className="space-y-2">
                {quizResults.slice(-3).reverse().map((result, index) => (
                  <div key={index} className="bg-gray-100 rounded-lg p-3 flex justify-between items-center">
                    <div>
                      <span className="font-semibold">{result.subject}</span>
                      <span className="text-sm text-gray-600 ml-2">({result.difficulty})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">{result.date}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        result.percentage >= 80 ? 'bg-green-200 text-green-800' :
                        result.percentage >= 60 ? 'bg-yellow-200 text-yellow-800' :
                        'bg-red-200 text-red-800'
                      }`}>
                        {result.percentage}%
                      </span>
                      <span className="text-sm font-bold text-blue-600">+{result.points} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No recent activity. Start a quiz to begin!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
  const SubjectsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-sky-300 via-blue-400 to-blue-500 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Choose Your Subject 📚
            </h2>
            <button
              onClick={() => setCurrentView('dashboard-student')}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition duration-300"
            >
              ← Back to Dashboard
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUBJECTS.map((subject) => (
              <div
                key={subject.id}
                className={`bg-gradient-to-r ${subject.color} rounded-xl p-6 text-white transform hover:scale-105 transition duration-300 shadow-lg cursor-pointer`}
                onClick={() => {
                  setSelectedSubject(subject.id);
                  setCurrentView('difficulty-select');
                }}
              >
                <div className="text-5xl mb-4">{subject.icon}</div>
                <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                <p className="text-sm opacity-90">{subject.description}</p>
                <div className="mt-4 bg-white/20 rounded-lg p-2">
                  <p className="text-xs">Click to select difficulty</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const DifficultySelectPage = () => {
    const subject = SUBJECTS.find(s => s.id === selectedSubject);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-500 p-4 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            {subject?.icon} {subject?.name}
          </h2>
          <p className="text-gray-600 text-center mb-8">Select Difficulty Level</p>
          
          <div className="space-y-4">
            <button
              onClick={() => startQuiz(selectedSubject, 'easy')}
              className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold py-6 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-2xl mb-2">😊 Easy</div>
              <div className="text-sm opacity-90">10 points per question • Great for beginners</div>
            </button>
            
            <button
              onClick={() => startQuiz(selectedSubject, 'medium')}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-6 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-2xl mb-2">🤔 Medium</div>
              <div className="text-sm opacity-90">15 points per question • Some challenge</div>
            </button>
            
            <button
              onClick={() => startQuiz(selectedSubject, 'hard')}
              className="w-full bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold py-6 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="text-2xl mb-2">🔥 Hard</div>
              <div className="text-sm opacity-90">20 points per question • Test your skills!</div>
            </button>
          </div>
          
          <button
            onClick={() => setCurrentView('subjects')}
            className="w-full mt-6 text-gray-600 hover:text-gray-800 font-medium"
          >
            ← Choose Different Subject
          </button>
        </div>
      </div>
    );
  };

  // Enhanced Quiz Component with Timer
  const QuizPage = () => {
    if (!currentQuiz || !currentQuiz.questions || currentQuestion >= currentQuiz.questions.length) {
      return <div>Loading...</div>;
    }
    
    const question = currentQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-500 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Header with Timer */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{currentQuiz.name}</h2>
              <div className="flex items-center gap-4">
                <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-gray-600'}`}>
                  ⏱️ {timeLeft}s
                </div>
                <div className="text-sm text-gray-600">
                  Question {currentQuestion + 1} of {currentQuiz.questions.length}
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
              <div 
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {/* Difficulty and Points Badge */}
            <div className="flex justify-between items-center mb-6">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                difficulty === 'easy' ? 'bg-green-200 text-green-800' :
                difficulty === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                'bg-red-200 text-red-800'
              }`}>
                {difficulty.toUpperCase()}
              </span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                🏆 {question.points} points
              </span>
            </div>
            
            {/* Question */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">{question.question}</h3>
              
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className="w-full p-4 text-left bg-gray-100 hover:bg-blue-100 rounded-lg transition duration-300 border-2 border-transparent hover:border-blue-300 transform hover:scale-102"
                  >
                    <span className="font-medium text-gray-700">
                      {String.fromCharCode(65 + index)}. {option}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={() => handleAnswer(-1)}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Skip Question →
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ResultPage = () => {
    const latestResult = quizResults[quizResults.length - 1];
    
    const getMessage = (percentage) => {
      if (percentage === 100) return "Perfect Score! You're a genius! 🌟";
      if (percentage >= 80) return "Excellent work! Keep it up! 🎉";
      if (percentage >= 60) return "Good job! You're improving! 😊";
      return "Keep practicing! You'll do better next time! 💪";
    };
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-teal-500 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <div className="text-8xl mb-4 animate-bounce">
                {latestResult.percentage >= 80 ? '🏆' : latestResult.percentage >= 60 ? '⭐' : '📚'}
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Quiz Completed!</h2>
              <p className="text-lg text-gray-600 mt-2">{getMessage(latestResult.percentage)}</p>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">{latestResult.subject}</h3>
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {latestResult.score}/{latestResult.total}
              </div>
              <div className="text-3xl font-semibold text-gray-700">
                {latestResult.percentage}%
              </div>
              
              <div className="mt-6">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div 
                    className={`h-6 rounded-full transition-all duration-1000 ${
                      latestResult.percentage >= 80 ? 'bg-gradient-to-r from-green-400 to-green-600' : 
                      latestResult.percentage >= 60 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 
                      'bg-gradient-to-r from-red-400 to-red-500'
                    }`}
                    style={{ width: `${latestResult.percentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-2xl">🏆</div>
                  <div className="text-xl font-bold text-gray-800">+{latestResult.points}</div>
                  <div className="text-xs text-gray-600">Points Earned</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-2xl">⏱️</div>
                  <div className="text-xl font-bold text-gray-800">{latestResult.timeSpent}s</div>
                  <div className="text-xs text-gray-600">Time Spent</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-2xl">📊</div>
                  <div className="text-xl font-bold text-gray-800">{difficulty}</div>
                  <div className="text-xs text-gray-600">Difficulty</div>
                </div>
              </div>
            </div>
            
            {showReward && (
              <div className="bg-yellow-100 border-2 border-yellow-300 rounded-lg p-4 mb-6 animate-pulse">
                <div className="text-2xl mb-2">🎖️ Achievement Unlocked!</div>
                <div className="font-semibold">Perfect Score Master</div>
              </div>
            )}
                
            <div className="space-y-3">
              <button
                onClick={() => {
                  setCurrentView('difficulty-select');
                  setShowReward(false);
                }}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Try Again
              </button>
              
              <button
                onClick={() => {
                  setCurrentView('subjects');
                  setShowReward(false);
                }}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Choose Another Subject
              </button>
              
              <button
                onClick={() => {
                  setCurrentView('dashboard-student');
                  setShowReward(false);
                }}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 rounded-lg transition duration-300"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const TeacherDashboard = () => {
    const studentResults = quizResults.filter(result => result.studentId);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-400 to-purple-500 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Teacher Dashboard - {currentUser.name} 👨‍🏫
              </h2>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
              >
                Logout
              </button>
            </div>
            
           
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl p-4 text-white">
                <div className="text-2xl mb-2">👥</div>
                <div className="text-2xl font-bold">{USERS.students.length}</div>
                <div className="text-sm">Total Students</div>
              </div>
              <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-xl p-4 text-white">
                <div className="text-2xl mb-2">📝</div>
                <div className="text-2xl font-bold">{studentResults.length}</div>
                <div className="text-sm">Quizzes Completed</div>
              </div>
              <div className="bg-gradient-to-r from-purple-400 to-purple-500 rounded-xl p-4 text-white">
                <div className="text-2xl mb-2">📊</div>
                <div className="text-2xl font-bold">
                  {studentResults.length > 0 
                    ? Math.round(studentResults.reduce((acc, r) => acc + r.percentage, 0) / studentResults.length) + '%'
                    : '0%'}
                </div>
                <div className="text-sm">Average Score</div>
              </div>
              <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-4 text-white">
                <div className="text-2xl mb-2">📚</div>
                <div className="text-2xl font-bold">{SUBJECTS.length}</div>
                <div className="text-sm">Subjects</div>
              </div>
            </div>
            
           
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Student Performance</h3>
              
              {studentResults.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-gray-600 text-lg">No quiz results available yet.</p>
                  <p className="text-gray-500">Students haven't taken any quizzes.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-lg">
                    <thead className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      <tr>
                        <th className="p-4 text-left">Student Name</th>
                        <th className="p-4 text-left">Subject</th>
                        <th className="p-4 text-left">Difficulty</th>
                        <th className="p-4 text-left">Score</th>
                        <th className="p-4 text-left">Percentage</th>
                        <th className="p-4 text-left">Points</th>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentResults.map((result, index) => (
                        <tr key={index} className="hover:bg-gray-50 border-b">
                          <td className="p-4 text-gray-800">{result.studentName}</td>
                          <td className="p-4 text-gray-800">{result.subject}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              result.difficulty === 'easy' ? 'bg-green-200 text-green-800' :
                              result.difficulty === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                              'bg-red-200 text-red-800'
                            }`}>
                              {result.difficulty}
                            </span>
                          </td>
                          <td className="p-4 text-gray-800">{result.score}/{result.total}</td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              result.percentage >= 80 ? 'bg-green-200 text-green-800' :
                              result.percentage >= 60 ? 'bg-yellow-200 text-yellow-800' :
                              'bg-red-200 text-red-800'
                            }`}>
                              {result.percentage}%
                            </span>
                          </td>
                          <td className="p-4 text-gray-800">+{result.points}</td>
                          <td className="p-4 text-gray-800">{result.date}</td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              result.percentage >= 80 ? 'bg-green-200 text-green-800' :
                              result.percentage >= 60 ? 'bg-yellow-200 text-yellow-800' :
                              'bg-red-200 text-red-800'
                            }`}>
                              {result.percentage >= 80 ? 'A' : result.percentage >= 60 ? 'B' : 'C'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProgressPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Your Progress 📊</h2>
            <button
              onClick={() => setCurrentView('dashboard-student')}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              ← Back
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUBJECTS.slice(0, 4).map((subject) => {
              const subjectResults = quizResults.filter(r => r.subject === subject.name);
              const avgScore = subjectResults.length > 0 
                ? Math.round(subjectResults.reduce((acc, r) => acc + r.percentage, 0) / subjectResults.length)
                : 0;
                
              return (
                <div key={subject.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <span className="text-3xl mr-3">{subject.icon}</span>
                    <h3 className="text-lg font-semibold">{subject.name}</h3>
                  </div>
                  <div className="mb-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Average Score</span>
                      <span>{avgScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                        style={{ width: `${avgScore}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {subjectResults.length} quiz{subjectResults.length !== 1 ? 'zes' : ''} completed
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const LeaderboardPage = () => {
    const allStudents = USERS.students.map(student => ({
      ...student,
      totalPoints: student.points + (student.id === currentUser.id ? totalPoints - currentUser.points : 0)
    })).sort((a, b) => b.totalPoints - a.totalPoints);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-500 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Leaderboard 🏆</h2>
              <button
                onClick={() => setCurrentView('dashboard-student')}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
              >
                ← Back
              </button>
            </div>
            
            <div className="space-y-3">
              {allStudents.map((student, index) => (
                <div 
                  key={student.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    student.id === currentUser.id ? 'bg-blue-100 border-2 border-blue-300' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`text-2xl font-bold ${
                      index === 0 ? 'text-yellow-500' :
                      index === 1 ? 'text-gray-400' :
                      index === 2 ? 'text-orange-600' :
                      'text-gray-600'
                    }`}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                    <div className="text-3xl">{student.avatar}</div>
                    <div>
                      <div className="font-semibold text-gray-800">
                        {student.name} {student.id === currentUser.id && '(You)'}
                      </div>
                      <div className="text-sm text-gray-600">Grade {student.grade}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">{student.totalPoints}</div>
                    <div className="text-sm text-gray-600">points</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      {currentView === 'home' && <HomePage />}
      {currentView === 'login-student' && <LoginPage type="students" />}
      {currentView === 'login-teacher' && <LoginPage type="teachers" />}
      {currentView === 'dashboard-student' && <StudentDashboard />}
      {currentView === 'dashboard-teacher' && <TeacherDashboard />}
      {currentView === 'subjects' && <SubjectsPage />}
      {currentView === 'difficulty-select' && <DifficultySelectPage />}
      {currentView === 'quiz' && <QuizPage />}
      {currentView === 'result' && <ResultPage />}
      {currentView === 'progress' && <ProgressPage />}
      {currentView === 'leaderboard' && <LeaderboardPage />}
    </div>
  );
}

export default App;

