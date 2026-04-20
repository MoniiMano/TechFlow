import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Bookmark, Share2, Calendar, User } from 'lucide-react';
import { formatDistanceToNow } from '../utils/dateUtils';
import CategoryBadge from './CategoryBadge';
import TagList from './TagList';

const PostCard = ({ post, index = 0 }) => {
  const {
    id,
    title,
    excerpt,
    content,
    author,
    createdAt,
    tags,
    likes = 0,
    comments = 0,
    readTime = '5 min read',
    category = 'General'
  } = post;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-100">{author.name}</p>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Calendar className="w-3 h-3" />
                <span>{formatDistanceToNow(createdAt)}</span>
                <span>•</span>
                <span>{readTime}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <CategoryBadge category={category} size="sm" />
          </div>
        </div>

        {/* Content */}
        <Link to={`/posts/${id}`} className="block group/link">
          <h2 className="text-xl font-bold text-gray-100 mb-3 group-hover/link:text-blue-400 transition-colors duration-300 line-clamp-2">
            {title}
          </h2>
          <p className="text-gray-300 mb-4 line-clamp-3 leading-relaxed">
            {excerpt || content?.substring(0, 150) + '...'}
          </p>
        </Link>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="mb-4">
            <TagList 
              tags={tags} 
              maxVisible={3} 
              size="xs"
              onTagClick={(tag) => console.log('Tag clicked:', tag)}
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-gray-400 hover:text-red-400 transition-colors duration-200 group/btn">
              <Heart className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
              <span className="text-sm">{likes}</span>
            </button>
            <button className="flex items-center space-x-1 text-gray-400 hover:text-blue-400 transition-colors duration-200 group/btn">
              <MessageCircle className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
              <span className="text-sm">{comments}</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-200">
              <Bookmark className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-all duration-200">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;