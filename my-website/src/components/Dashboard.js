import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Compass, 
  Briefcase, 
  Play, 
  Code, 
  Target,
  Youtube,
  MoreHorizontal,
  Settings,
  Grid,
  HelpCircle,
  Bell,
  Search,
  User,
  Clock,
  BookOpen,
  Heart,
  ExternalLink,
  TrendingUp,
  CheckCircle,
  Star
} from 'lucide-react';

const HomePage = () => {
  const [activeNav, setActiveNav] = useState('home');
  const [continueLearning, setContinueLearning] = useState(null);
  const [trainings, setTrainings] = useState([]);
  const [favoriteChannels, setFavoriteChannels] = useState([]);
  const [internetResources, setInternetResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trainingFilter, setTrainingFilter] = useState('active');

  // Mock user data
  const user = {
    name: 'Tapas',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&q=80'
  };

  // Mock API calls
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Continue Learning Data
      setContinueLearning({
        course: 'Advanced React Patterns',
        progress: 65,
        lastWatched: '2 hours ago',
        currentModule: 'State Management with Redux',
        nextLesson: 'Middleware and Async Actions',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=60&fit=crop'
      });

      // Trainings Data
      setTrainings([
        {
          id: 1,
          title: 'JavaScript Fundamentals',
          progress: 100,
          status: 'completed',
          duration: '8 hours',
          skillLevel: 'Beginner',
          thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=80&h=60&fit=crop'
        },
        {
          id: 2,
          title: 'React Masterclass',
          progress: 75,
          status: 'active',
          duration: '12 hours',
          skillLevel: 'Intermediate',
          thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=80&h=60&fit=crop'
        },
        {
          id: 3,
          title: 'Node.js Backend Development',
          progress: 30,
          status: 'active',
          duration: '10 hours',
          skillLevel: 'Intermediate',
          thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=80&h=60&fit=crop'
        }
      ]);

      // Favorite Channels Data
      setFavoriteChannels([
        {
          id: 1,
          name: 'React Masters',
          category: 'Web Development',
          description: 'Advanced React patterns and best practices',
          thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=80&h=60&fit=crop',
          isFavorite: true
        },
        {
          id: 2,
          name: 'AI Simplified',
          category: 'Artificial Intelligence',
          description: 'Making AI concepts easy to understand',
          thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=80&h=60&fit=crop',
          isFavorite: true
        },
        {
          id: 3,
          name: 'Data Science Dojo',
          category: 'Data Science',
          description: 'Practical data science tutorials',
          thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=60&fit=crop',
          isFavorite: true
        }
      ]);

      // Internet Resources Data
      setInternetResources([
        {
          id: 1,
          title: 'Understanding React Hooks Deep Dive',
          summary: 'A comprehensive guide to mastering React Hooks with real-world examples',
          source: 'Medium',
          thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=80&h=60&fit=crop',
          topic: 'React',
          readTime: '8 min'
        },
        {
          id: 2,
          title: 'AI-Powered Learning Systems',
          summary: 'How artificial intelligence is revolutionizing education and personalized learning',
          source: 'Towards Data Science',
          thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=80&h=60&fit=crop',
          topic: 'AI',
          readTime: '12 min'
        },
        {
          id: 3,
          title: 'Building Scalable Backends with Node.js',
          summary: 'Best practices for creating robust and scalable backend systems',
          source: 'YouTube',
          thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=80&h=60&fit=crop',
          topic: 'Backend',
          readTime: '15 min'
        }
      ]);

      setLoading(false);
    };

    fetchData();
  }, []);

  const toggleFavorite = (channelId) => {
    setFavoriteChannels(prev => 
      prev.filter(channel => channel.id !== channelId)
    );
  };

  const filteredTrainings = trainings.filter(training => {
    if (trainingFilter === 'active') return training.status === 'active';
    if (trainingFilter === 'completed') return training.status === 'completed';
    return true;
  });

  const trainingStats = {
    total: trainings.length,
    completed: trainings.filter(t => t.status === 'completed').length,
    overallProgress: Math.round(trainings.reduce((acc, t) => acc + t.progress, 0) / trainings.length),
    skillLevel: 'Intermediate'
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar Skeleton */}
        <div className="w-64 bg-white border-r border-gray-200 p-6">
          <div className="animate-pulse">
            {[...Array(11)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 rounded mb-4"></div>
            ))}
          </div>
        </div>
        
        {/* Main Content Skeleton */}
        <div className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded mb-6"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">LearnAI</h1>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'navigator', icon: Compass, label: 'Navigator' },
              { id: 'internship', icon: Briefcase, label: 'Internship' },
              { id: 'playground', icon: Play, label: 'Playground' },
              { id: 'scratch', icon: Code, label: 'Scratch' },
              { id: 'goals', icon: Target, label: 'Goals' },
              { id: 'channels', icon: Youtube, label: 'Channels' },
              { id: 'more', icon: MoreHorizontal, label: 'More' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeNav === item.id
                      ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="sidebar-icon" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <ul className="space-y-2">
            {[
              { id: 'settings', icon: Settings, label: 'Settings' },
              { id: 'apps', icon: Grid, label: 'Apps' },
              { id: 'help', icon: HelpCircle, label: 'Help' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeNav === item.id
                      ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="sidebar-icon" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {user.name} 👋
              </h1>
              <p className="text-gray-600 mt-1">
                You're doing great! Let's continue your learning journey today.
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-8">
          {/* Continue Learning Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Continue Learning</h2>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                View All
              </button>
            </div>

            {continueLearning ? (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={continueLearning.thumbnail} 
                      alt={continueLearning.course}
                      className="w-16 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{continueLearning.course}</h3>
                      <p className="text-sm text-gray-600">{continueLearning.currentModule}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{continueLearning.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${continueLearning.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    Last watched {continueLearning.lastWatched}
                  </div>

                  <p className="text-sm text-gray-600 italic">
                    "Next up: {continueLearning.nextLesson}"
                  </p>
                </div>

                <div className="flex items-center justify-center">
                  <button className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Continue Learning</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">Start a new course to begin learning!</p>
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  Browse Courses
                </button>
              </div>
            )}
          </section>

          {/* My Training Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">My Training</h2>
              
              <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                {['all', 'active', 'completed'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTrainingFilter(filter)}
                    className={`px-3 py-1 rounded-md text-sm font-medium capitalize transition-colors ${
                      trainingFilter === filter
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Training Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-gray-900">{trainingStats.total}</div>
                <div className="text-sm text-gray-600">Total Trainings</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{trainingStats.completed}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-primary-600">{trainingStats.overallProgress}%</div>
                <div className="text-sm text-gray-600">Overall Progress</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">{trainingStats.skillLevel}</div>
                <div className="text-sm text-gray-600">Skill Level</div>
              </div>
            </div>

            {/* Training List */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTrainings.map((training) => (
                <div key={training.id} className="border border-gray-200 rounded-lg p-4 card-hover">
                  <div className="flex items-start space-x-3 mb-3">
                    <img 
                      src={training.thumbnail} 
                      alt={training.title}
                      className="w-12 h-9 rounded object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{training.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          training.status === 'completed' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {training.status}
                        </span>
                        <span className="text-xs text-gray-500">{training.skillLevel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{training.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          training.status === 'completed' ? 'bg-green-500' : 'bg-primary-600'
                        }`}
                        style={{ width: `${training.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {training.duration}
                    </span>
                    <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                      {training.status === 'completed' ? 'Review' : 'Continue'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* My Favourite Channels Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">My Favourite Channels</h2>
                <p className="text-gray-600 mt-1">
                  {favoriteChannels.length} favourite channel{favoriteChannels.length !== 1 ? 's' : ''}
                </p>
              </div>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                Explore Channels
              </button>
            </div>

            {favoriteChannels.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteChannels.map((channel) => (
                  <div key={channel.id} className="border border-gray-200 rounded-lg p-4 card-hover">
                    <div className="flex items-start justify-between mb-3">
                      <img 
                        src={channel.thumbnail} 
                        alt={channel.name}
                        className="w-16 h-12 rounded object-cover"
                      />
                      <button 
                        onClick={() => toggleFavorite(channel.id)}
                        className="text-red-500 hover:text-red-600 transition-colors"
                      >
                        <Heart className="w-5 h-5 fill-current" />
                      </button>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-1">{channel.name}</h3>
                    <span className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                      {channel.category}
                    </span>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{channel.description}</p>
                    
                    <button className="w-full mt-4 border border-gray-300 text-gray-700 hover:border-gray-400 rounded-lg py-2 text-sm font-medium transition-colors">
                      View Channel
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No favourite channels yet — explore and add your favourites!</p>
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  Explore Channels
                </button>
              </div>
            )}
          </section>

          {/* Based on Internet Section */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Based on Internet</h2>
              
              <div className="flex space-x-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search resources..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option>All Topics</option>
                  <option>React</option>
                  <option>AI</option>
                  <option>Backend</option>
                </select>
              </div>
            </div>

            {internetResources.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {internetResources.map((resource) => (
                  <div key={resource.id} className="border border-gray-200 rounded-lg overflow-hidden card-hover">
                    <img 
                      src={resource.thumbnail} 
                      alt={resource.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                          {resource.topic}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {resource.readTime}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{resource.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{resource.summary}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Source: {resource.source}</span>
                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                          Open Resource
                          <ExternalLink className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No trending materials found. Try a new topic!</p>
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  Refresh Recommendations
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default HomePage;