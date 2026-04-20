import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Users, BookOpen, Code2, ArrowRight, Star, Zap, 
  Terminal, Sparkles, Rocket, Brain, Coffee, Plus,
  Play, ChevronRight, Activity, Globe, Shield
} from 'lucide-react';
import PostCard from '../components/PostCard';
import { mockPosts, mockCategories } from '../data/mockData';

const Home = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [stats] = useState({
    totalPosts: 2850,
    activeUsers: 15600,
    totalViews: 89200
  });

  useEffect(() => {
    // Simulate API call
    setFeaturedPosts(mockPosts.slice(0, 3));
  }, []);

  const features = [
    {
      icon: Code2,
      title: "Code & Share",
      description: "Share code snippets, tutorials, and solutions with syntax highlighting",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: Brain,
      title: "Learn & Grow",
      description: "Discover cutting-edge technologies and best practices from experts",
      color: "from-purple-500 to-pink-400"
    },
    {
      icon: Users,
      title: "Build Together",
      description: "Collaborate on projects and get feedback from the community",
      color: "from-green-500 to-emerald-400"
    }
  ];

  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'Python', icon: '🐍' },
    { name: 'Go', icon: '🐹' },
    { name: 'Rust', icon: '🦀' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-full mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-400 mr-2" />
              <span className="text-sm text-gray-300">Welcome to the future of tech sharing</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-gray-100">Where Developers</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Build & Share
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Join thousands of developers sharing knowledge, building amazing projects, 
              and growing together in the most vibrant tech community.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/posts"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105"
              >
                <Rocket className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Explore Posts
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/create"
                className="group inline-flex items-center px-8 py-4 bg-gray-800/50 text-gray-100 font-semibold rounded-2xl border border-gray-700/50 hover:bg-gray-700/50 hover:border-gray-600/50 transition-all duration-300 backdrop-blur-sm"
              >
                <Plus className="w-5 h-5 mr-2" />
                Start Creating
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-cyan-500/20 rounded-full blur-xl animate-pulse delay-2000"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, label: 'Posts Published', value: stats.totalPosts, color: 'blue' },
              { icon: Users, label: 'Active Developers', value: stats.activeUsers, color: 'purple' },
              { icon: TrendingUp, label: 'Monthly Views', value: stats.totalViews, color: 'cyan' }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 text-center hover:border-gray-600/50 transition-all duration-300 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br from-${stat.color}-500/20 to-${stat.color}-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 text-${stat.color}-400`} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-100 mb-2">{stat.value.toLocaleString()}</h3>
                  <p className="text-gray-400">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
              Why Developers Choose
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">TechFlow</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to share knowledge, learn new skills, and build amazing projects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 hover:border-gray-600/50 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  <div className="relative z-10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-100 mb-4">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-100 mb-4">Popular Technologies</h3>
            <p className="text-gray-400">Join discussions about the latest and greatest in tech</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4 text-center hover:border-gray-600/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">{tech.icon}</div>
                <h3 className="font-semibold text-gray-100 text-sm">{tech.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-100 mb-2">Featured Posts</h2>
              <p className="text-gray-400">Discover the most popular content from our community</p>
            </div>
            <Link
              to="/posts"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium group transition-colors duration-300"
            >
              View All Posts
              <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-500/25">
              <Rocket className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-6">
              Ready to Share Your Knowledge?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join our community of developers and start contributing today
            </p>
            <Link
              to="/create"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105"
            >
              Create Your First Post
              <Star className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;