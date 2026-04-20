import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, MapPin, Globe, Calendar, Edit3, Settings, 
  BookOpen, Heart, MessageCircle, TrendingUp, Award,
  Mail
} from 'lucide-react';
import PostCard from '../components/PostCard';
import SocialIcons from '../components/SocialIcons';
import { mockUsers, mockPosts } from '../data/mockData';
import { formatDate } from '../utils/dateUtils';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUser(mockUsers[0]);
      setUserPosts(mockPosts.filter(post => post.author.id === 1));
      setLoading(false);
    }, 500);
  }, []);

  const stats = [
    { label: 'Posts', value: userPosts.length, icon: BookOpen, color: 'blue' },
    { label: 'Likes', value: userPosts.reduce((sum, post) => sum + post.likes, 0), icon: Heart, color: 'red' },
    { label: 'Comments', value: userPosts.reduce((sum, post) => sum + post.comments, 0), icon: MessageCircle, color: 'green' },
    { label: 'Views', value: '12.5k', icon: TrendingUp, color: 'purple' },
  ];

  const achievements = [
    { title: 'First Post', description: 'Published your first article', icon: '🎉', earned: true },
    { title: 'Popular Author', description: 'Received 100+ likes', icon: '⭐', earned: true },
    { title: 'Community Helper', description: 'Helped 50+ developers', icon: '🤝', earned: true },
    { title: 'Consistent Writer', description: 'Posted for 30 days straight', icon: '🔥', earned: false },
  ];

  const tabs = [
    { id: 'posts', label: 'Posts', count: userPosts.length },
    { id: 'liked', label: 'Liked', count: 23 },
    { id: 'bookmarks', label: 'Bookmarks', count: 15 },
    { id: 'achievements', label: 'Achievements', count: achievements.filter(a => a.earned).length },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-12 h-12 text-white" />
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-100 mb-1">{user.name}</h1>
                  <p className="text-gray-400">@{user.username}</p>
                </div>
                <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25">
                    <Edit3 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-xl transition-all duration-300">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">{user.bio}</p>

              {/* User Details */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                {user.location && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center space-x-1">
                    <Globe className="w-4 h-4" />
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
                      {user.website.replace('https://', '')}
                    </a>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {formatDate(user.joinDate)}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-3 mb-4">
                <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-xl transition-all duration-300">
                  <SocialIcons.Github className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-xl transition-all duration-300">
                  <SocialIcons.Twitter className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-xl transition-all duration-300">
                  <SocialIcons.Linkedin className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-xl transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </button>
              </div>

              {/* Follow Stats */}
              <div className="flex items-center space-x-6 pt-4 border-t border-gray-700/50">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-100">{user.followers.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-100">{user.following.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Following</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 text-center hover:border-gray-600/50 transition-all duration-300">
                <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
                <div className="text-2xl font-bold text-gray-100 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="border-b border-gray-700/50">
            <nav className="flex space-x-8 px-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-300 relative ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                    activeTab === tab.id 
                      ? 'bg-blue-500/20 text-blue-300' 
                      : 'bg-gray-700/50 text-gray-400'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'posts' && (
              <div className="space-y-6">
                {userPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userPosts.map((post, index) => (
                      <PostCard key={post.id} post={post} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-200 mb-2">No posts yet</h3>
                    <p className="text-gray-400">Start sharing your knowledge with the community!</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      achievement.earned
                        ? 'bg-green-500/10 border-green-500/30 hover:bg-green-500/20'
                        : 'bg-gray-700/30 border-gray-600/30 opacity-60'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <h3 className={`font-medium ${
                          achievement.earned ? 'text-green-300' : 'text-gray-400'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-sm ${
                          achievement.earned ? 'text-green-400' : 'text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                      </div>
                      {achievement.earned && (
                        <Award className="w-5 h-5 text-green-400 ml-auto" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {(activeTab === 'liked' || activeTab === 'bookmarks') && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  {activeTab === 'liked' ? (
                    <Heart className="w-8 h-8 text-gray-500" />
                  ) : (
                    <BookOpen className="w-8 h-8 text-gray-500" />
                  )}
                </div>
                <h3 className="text-lg font-medium text-gray-200 mb-2">
                  No {activeTab} yet
                </h3>
                <p className="text-gray-400">
                  {activeTab === 'liked' 
                    ? 'Posts you like will appear here' 
                    : 'Posts you bookmark will appear here'
                  }
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;