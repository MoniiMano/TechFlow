// Valid Lucide React icons - this list helps prevent import errors
// Reference: https://lucide.dev/icons/

export const VALID_LUCIDE_ICONS = [
  // Common icons used in the project
  'Heart', 'MessageCircle', 'Bookmark', 'Share2', 'Calendar', 'User', 'Tag',
  'Search', 'Menu', 'X', 'Code2', 'Plus', 'ArrowLeft', 'Eye', 'Clock',
  'ThumbsUp', 'Flag', 'Copy', 'Check', 'TrendingUp', 'Users', 'BookOpen',
  'ArrowRight', 'Star', 'Zap', 'Terminal', 'Sparkles', 'Rocket', 'Brain',
  'Coffee', 'Play', 'ChevronRight', 'Activity', 'Globe', 'Shield',
  'Filter', 'SortAsc', 'Save', 'Upload', 'Type', 'FileText', 'Code',
  'Image', 'Link', 'Bold', 'Italic', 'List', 'MapPin', 'Edit3', 'Settings',
  'Award', 'Mail', 'Home'
];

// Icons that DON'T exist in Lucide React (common mistakes)
export const INVALID_LUCIDE_ICONS = [
  'Github', 'Twitter', 'Linkedin', 'Facebook', 'Instagram', 'YouTube',
  'Discord', 'Slack', 'WhatsApp', 'Telegram', 'Reddit', 'Pinterest',
  'TikTok', 'Snapchat', 'Twitch'
];

/**
 * Validates if an icon name exists in Lucide React
 * @param {string} iconName - The icon name to validate
 * @returns {boolean} - True if valid, false if invalid
 */
export const isValidLucideIcon = (iconName) => {
  return VALID_LUCIDE_ICONS.includes(iconName);
};

/**
 * Checks if an icon is known to be invalid
 * @param {string} iconName - The icon name to check
 * @returns {boolean} - True if known to be invalid
 */
export const isInvalidLucideIcon = (iconName) => {
  return INVALID_LUCIDE_ICONS.includes(iconName);
};

/**
 * Suggests alternatives for invalid icons
 * @param {string} iconName - The invalid icon name
 * @returns {string|null} - Suggested alternative or null
 */
export const suggestAlternative = (iconName) => {
  const alternatives = {
    'Github': 'Use inline SVG or external-link icon',
    'Twitter': 'Use inline SVG or external-link icon',
    'Linkedin': 'Use inline SVG or external-link icon',
    'Facebook': 'Use inline SVG or external-link icon',
    'Instagram': 'Use inline SVG or external-link icon',
    'YouTube': 'Use inline SVG or play icon',
    'Discord': 'Use inline SVG or message-circle icon',
    'Slack': 'Use inline SVG or message-square icon'
  };
  
  return alternatives[iconName] || 'Use inline SVG or find alternative Lucide icon';
};

/**
 * Development helper to validate icon imports
 * Only runs in development mode
 */
export const validateIconImports = (icons) => {
  if (process.env.NODE_ENV !== 'development') return;
  
  const invalidIcons = icons.filter(isInvalidLucideIcon);
  
  if (invalidIcons.length > 0) {
    console.error('❌ Invalid Lucide React icons detected:', invalidIcons);
    invalidIcons.forEach(icon => {
      console.warn(`🔧 ${icon}: ${suggestAlternative(icon)}`);
    });
  }
};