import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import VerticalNav from './VerticalNav';
import TopBar from './TopBar';
import GameCarousel from './GameCarousel';
import { Clock, Lightbulb, ChevronRight } from 'lucide-react';
import { fetchContinueLearning, fetchMyTraining, fetchMyFavouriteChannels, fetchBasedOnInternet } from '../../lib/api';
import { useNavigate } from 'react-router-dom';

const HomeDashboard = () => {
  const navigate = useNavigate();
  const [continueData, setContinueData] = useState(null);
  const [trainingData, setTrainingData] = useState(null);
  const [favouritesData, setFavouritesData] = useState(null);
  const [internetData, setInternetData] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  const fetchTabData = async (tab) => {
    setIsLoading(true);
    try {
      switch (tab) {
        case 'continue':
          const continueResult = await fetchContinueLearning();
          setContinueData(continueResult);
          break;
        case 'trainings':
          const trainingsResult = await fetchMyTraining();
          setTrainingData(trainingsResult);
          break;
        case 'favourites':
          const favouritesResult = await fetchMyFavouriteChannels();
          setFavouritesData(favouritesResult);
          break;
        case 'internet':
          const internetResult = await fetchBasedOnInternet();
          setInternetData(internetResult);
          break;
      }
    } catch (error) {
      console.error('Error fetching tab data:', error);
      // Could add error state/UI here
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initial data fetch for the first tab
    fetchTabData('continue');
  }, []);

  const handleContinue = (path) => {
    // navigate to the next lesson; for now we simulate by pushing path
    if (path) navigate(path);
  };

  const handleToggleFavourite = (id) => {
    setFavouritesData(prev => ({
      ...prev,
      channels: prev.channels.filter(c => c.id !== id),
      total: prev.total - 1
    }));
  };

  const handleSearchInternet = (q) => {
    fetchBasedOnInternet(q).then(d => setInternetData(d));
  };

  const tabs = ['continue', 'trainings', 'favourites', 'internet'];
  const [activeTab, setActiveTab] = useState('continue');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <VerticalNav />
      
      <div className="ml-16"> {/* Offset for vertical nav */}
        <div className="max-w-[1400px] mx-auto p-6">
          <TopBar />
          
          <GameCarousel />
          
          <div className="grid grid-cols-12 gap-6 mt-6">
            {/* Main Content Area */}
            <div className="col-span-12 lg:col-span-9">
              {/* Activity Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800 rounded-lg p-4 flex items-center gap-4">
                  <div className="p-3 bg-emerald-400/10 rounded-full">
                    <Lightbulb className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Activities</div>
                    <div className="text-xl font-semibold">0 activities</div>
                  </div>
                </div>
                
                <div className="bg-slate-800 rounded-lg p-4 flex items-center gap-4">
                  <div className="p-3 bg-emerald-400/10 rounded-full">
                    <Clock className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Assigned Trainings</div>
                    <div className="text-xl font-semibold">0 assigned trainings</div>
                  </div>
                </div>
              </div>

              {/* For You Section */}
              <div className="bg-slate-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">For You</h2>
                  <div className="text-sm text-slate-400">Personalized picks</div>
                </div>

                <div className="flex gap-4 border-b border-slate-700 mb-6">
                  {['Continue Learning', 'My Trainings', 'My Favorite Channels', 'Based on your Interest'].map((tab) => (
                    <button
                      key={tab}
                      className={`pb-3 px-1 text-sm font-medium relative ${
                        activeTab === tab.toLowerCase().replace(/\s+/g, '') ? 'text-white' : 'text-slate-400'
                      }`}
                      onClick={() => { 
                        const tabKey = tab.toLowerCase().replace(/\s+/g, '');
                        setActiveTab(tabKey); 
                        fetchTabData(tabKey);
                      }}
                    >
                      {tab}
                      {activeTab === tab.toLowerCase().replace(/\s+/g, '') && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="min-h-[300px]">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-[300px]">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-400"></div>
                    </div>
                  ) : (
                    <>
                      {activeTab === 'continue' && continueData && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {continueData.courses?.map(course => (
                            <div key={course.id} className="bg-slate-700/50 rounded-lg overflow-hidden">
                              <div className="aspect-video bg-slate-600 relative">
                                {course.thumbnail && (
                                  <img 
                                    src={course.thumbnail} 
                                    alt={course.title} 
                                    className="w-full h-full object-cover"
                                  />
                                )}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-500">
                                  <div 
                                    className="h-full bg-emerald-400" 
                                    style={{ width: `${course.progress}%` }}
                                  />
                                </div>
                              </div>
                              <div className="p-4">
                                <div className="flex justify-between text-sm text-slate-400 mb-2">
                                  <span>{course.level}</span>
                                  <span>{course.duration}</span>
                                </div>
                                <h3 className="font-semibold mb-2">{course.title}</h3>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-slate-400">{course.progress}% complete</span>
                                  <button 
                                    onClick={() => handleContinue(course.path)}
                                    className="text-emerald-400 hover:text-emerald-300"
                                  >
                                    Continue
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'trainings' && trainingData && (
                        <div className="grid gap-4">
                          <TrainingDashboard data={trainingData} />
                        </div>
                      )}

                      {activeTab === 'favourites' && favouritesData && (
                        <div className="grid gap-4">
                          <FavouriteChannelsGrid data={favouritesData} onToggle={handleToggleFavourite} />
                        </div>
                      )}

                      {activeTab === 'internet' && internetData && (
                        <div className="grid gap-4">
                          <InternetResourcesSection data={internetData} onSearch={handleSearchInternet} />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              {/* Learning Hours */}
              <div className="bg-emerald-400/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Learning Hours</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold">21h 8m</span>
                  <span className="text-sm text-slate-400">this fiscal year</span>
                </div>
              </div>

              {/* Trending Jobs */}
              <div className="bg-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Trending Jobs</h3>
                <div className="space-y-3">
                  {[
                    { title: 'Analyst/Programmer', company: 'Nirmund Digital' },
                    { title: 'Digital Marketing Associate', company: 'Nirmund Digital' },
                    { title: 'Senior QA Engineer', company: 'TALWORX SOLUTIONS' }
                  ].map((job, index) => (
                    <div key={index} className="group p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700/70 cursor-pointer">
                      <div className="font-medium">{job.title}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">{job.company}</span>
                        <ChevronRight className="opacity-0 group-hover:opacity-100 text-slate-400" size={16} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Favorite Channels */}
              {favouritesData && (
                <div className="bg-slate-800 rounded-lg p-6">
                  <FavouriteChannelsGrid data={favouritesData} onToggle={handleToggleFavourite} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
