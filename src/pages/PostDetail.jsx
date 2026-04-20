import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Heart, MessageCircle, Bookmark, Share2, Calendar, User, Tag, 
  ArrowLeft, Eye, Clock, ThumbsUp, Flag, Copy, Check, Send
} from 'lucide-react';
import { mockPosts } from '../data/mockData';
import { formatDistanceToNow, formatDate } from '../utils/dateUtils';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const foundPost = mockPosts.find(p => p.id === parseInt(id));
      setPost(foundPost);
      setLoading(false);
      
      // Mock comments
      setComments([
        {
          id: 1,
          author: { name: "John Doe", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" },
          content: "Great article! The examples really helped me understand the concepts better.",
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
          likes: 5
        },
        {
          id: 2,
          author: { name: "Jane Smith", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150" },
          content: "Thanks for sharing this. I've been struggling with this exact problem and your solution works perfectly!",
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          likes: 3
        }
      ]);
    }, 500);
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: { name: "You", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" },
        content: newComment,
        createdAt: new Date(),
        likes: 0
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-100 mb-2">Post not found</h1>
          <p className="text-gray-400 mb-4">The post you're looking for doesn't exist.</p>
          <Link to="/posts" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
            ← Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/posts"
          className="inline-flex items-center text-gray-400 hover:text-gray-200 mb-8 transition-colors duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          Back to Posts
        </Link>

        {/* Article */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden"
        >
          {/* Header */}
          <div className="p-8 border-b border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-100">{post.author.name}</h3>
                  <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(post.createdAt)}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>1.2k views</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  post.category === 'Tutorial' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  post.category === 'Article' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                  post.category === 'Guide' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                  'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                }`}>
                  {post.category}
                </span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4 leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 text-sm font-medium bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 cursor-pointer transition-all duration-300 border border-gray-600/30"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    liked 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                      : 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span>{post.likes + (liked ? 1 : 0)}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 px-4 py-2 rounded-xl transition-all duration-300">
                  <MessageCircle className="w-4 h-4" />
                  <span>{comments.length}</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    bookmarked 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                      : 'text-gray-400 hover:text-blue-400 hover:bg-blue-500/10'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-xl transition-all duration-300"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                </button>
                <button className="p-2 text-gray-400 hover:text-orange-400 hover:bg-orange-500/10 rounded-xl transition-all duration-300">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="prose prose-invert prose-blue max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} 
                className="text-gray-300 leading-relaxed"
              />
            </div>
          </div>
        </motion.article>

        {/* Comments Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8"
        >
          <h2 className="text-2xl font-bold text-gray-100 mb-6">
            Comments ({comments.length})
          </h2>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <div className="bg-gray-700/30 border border-gray-600/50 rounded-xl p-4 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500/50 transition-all duration-300">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts..."
                rows={4}
                className="w-full bg-transparent border-none outline-none text-gray-100 placeholder-gray-400 resize-none"
              />
              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-blue-500/25"
                >
                  <Send className="w-4 h-4" />
                  <span>Post Comment</span>
                </button>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map((comment) => (
              <motion.div 
                key={comment.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex space-x-4"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-gray-200">{comment.author.name}</h4>
                    <span className="text-sm text-gray-400">
                      {formatDistanceToNow(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-3 leading-relaxed">{comment.content}</p>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-gray-400 hover:text-red-400 transition-colors duration-300">
                      <ThumbsUp className="w-3 h-3" />
                      <span className="text-sm">{comment.likes}</span>
                    </button>
                    <button className="text-sm text-gray-400 hover:text-gray-200 transition-colors duration-300">
                      Reply
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default PostDetail;