import { motion } from 'framer-motion';

const CategoryBadge = ({ category, size = 'md', variant = 'default', className = '' }) => {
  const categoryColors = {
    'Tutorial': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Article': 'bg-green-500/20 text-green-300 border-green-500/30',
    'Guide': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    'News': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    'Discussion': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    'General': 'bg-gray-500/20 text-gray-300 border-gray-500/30'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2 py-1 text-xs',
    lg: 'px-3 py-1 text-sm'
  };

  const variants = {
    default: 'border backdrop-blur-sm',
    solid: 'shadow-lg',
    outline: 'border-2 bg-transparent'
  };

  const colorClass = categoryColors[category] || categoryColors['General'];
  const sizeClass = sizes[size];
  const variantClass = variants[variant];

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`
        inline-flex items-center font-medium rounded-full transition-all duration-300
        ${colorClass} ${sizeClass} ${variantClass} ${className}
      `}
    >
      {category}
    </motion.span>
  );
};

export default CategoryBadge;