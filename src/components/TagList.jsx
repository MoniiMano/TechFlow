import { Tag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TagList = ({ 
  tags = [], 
  onTagClick, 
  onTagRemove, 
  maxVisible = 3, 
  size = 'sm',
  removable = false,
  className = '' 
}) => {
  const visibleTags = tags.slice(0, maxVisible);
  const hiddenCount = Math.max(0, tags.length - maxVisible);

  const sizes = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm'
  };

  const sizeClass = sizes[size];

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <AnimatePresence>
        {visibleTags.map((tag, index) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className={`
              inline-flex items-center bg-gray-700/50 text-gray-300 rounded-lg 
              hover:bg-gray-600/50 hover:text-gray-200 transition-all duration-300 cursor-pointer
              border border-gray-600/30 backdrop-blur-sm
              ${sizeClass}
            `}
            onClick={() => onTagClick && onTagClick(tag)}
          >
            <Tag className="w-3 h-3 mr-1" />
            <span>{tag}</span>
            {removable && onTagRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTagRemove(tag);
                }}
                className="ml-1 text-gray-400 hover:text-gray-200 transition-colors duration-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </motion.span>
        ))}
      </AnimatePresence>
      
      {hiddenCount > 0 && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-gray-400 ${sizeClass}`}
        >
          +{hiddenCount} more
        </motion.span>
      )}
    </div>
  );
};

export default TagList;