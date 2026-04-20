import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Save, Eye, X, Plus, Tag, Type, FileText, 
  Code, Image, Link as LinkIcon, Bold, Italic, List, 
  Hash, Quote, Zap, Sparkles, ArrowLeft, Check
} from 'lucide-react';
import { mockCategories, mockTags } from '../data/mockData';

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [],
    readTime: '5 min read'
  });
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [activeSection, setActiveSection] = useState('title');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddTag = (tag) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      handleAddTag(tagInput.trim());
    }
  };

  const insertMarkdown = (syntax) => {
    const textarea = document.getElementById('content');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    let newText = '';
    switch (syntax) {
      case 'bold':
        newText = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        newText = `*${selectedText || 'italic text'}*`;
        break;
      case 'code':
        newText = selectedText.includes('\n') 
          ? `\`\`\`\n${selectedText || 'code block'}\n\`\`\``
          : `\`${selectedText || 'code'}\``;
        break;
      case 'link':
        newText = `[${selectedText || 'link text'}](url)`;
        break;
      case 'list':
        newText = `- ${selectedText || 'list item'}`;
        break;
      case 'heading':
        newText = `## ${selectedText || 'Heading'}`;
        break;
      case 'quote':
        newText = `> ${selectedText || 'Quote'}`;
        break;
      default:
        return;
    }

    const newContent = 
      textarea.value.substring(0, start) + 
      newText + 
      textarea.value.substring(end);
    
    setFormData(prev => ({ ...prev, content: newContent }));
    
    // Focus and set cursor position
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + newText.length, start + newText.length);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      navigate('/posts');
    }, 1500);
  };

  const toolbarButtons = [
    { icon: Bold, action: 'bold', tooltip: 'Bold', shortcut: 'Ctrl+B' },
    { icon: Italic, action: 'italic', tooltip: 'Italic', shortcut: 'Ctrl+I' },
    { icon: Code, action: 'code', tooltip: 'Code', shortcut: 'Ctrl+`' },
    { icon: LinkIcon, action: 'link', tooltip: 'Link', shortcut: 'Ctrl+K' },
    { icon: List, action: 'list', tooltip: 'List', shortcut: 'Ctrl+L' },
    { icon: Hash, action: 'heading', tooltip: 'Heading', shortcut: 'Ctrl+H' },
    { icon: Quote, action: 'quote', tooltip: 'Quote', shortcut: 'Ctrl+Q' },
  ];

  const progressSteps = [
    { id: 'title', label: 'Title', completed: !!formData.title },
    { id: 'content', label: 'Content', completed: !!formData.content },
    { id: 'meta', label: 'Details', completed: !!formData.category && formData.tags.length > 0 },
  ];

  const completedSteps = progressSteps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / progressSteps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/posts')}
              className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 rounded-xl transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Create New Post
              </h1>
              <p className="text-gray-400 mt-1">Share your knowledge with the TechFlow community</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setPreview(!preview)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                preview 
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{preview ? 'Edit' : 'Preview'}</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={saving || !formData.title || !formData.content}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-blue-500/25"
            >
              {saving ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{saving ? 'Publishing...' : 'Publish Post'}</span>
            </button>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-300">Progress</h3>
              <span className="text-sm text-gray-400">{completedSteps}/3 completed</span>
            </div>
            <div className="w-full bg-gray-700/50 rounded-full h-2 mb-4">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between">
              {progressSteps.map((step, index) => (
                <div key={step.id} className="flex items-center space-x-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    step.completed 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                      : 'bg-gray-700/50 text-gray-400'
                  }`}>
                    {step.completed ? <Check className="w-3 h-3" /> : <span className="text-xs">{index + 1}</span>}
                  </div>
                  <span className={`text-sm ${step.completed ? 'text-gray-200' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-300"
                onFocus={() => setActiveSection('title')}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Type className="w-5 h-5 text-blue-400" />
                  <label className="text-sm font-medium text-gray-200">
                    Title *
                  </label>
                </div>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter an engaging title for your post..."
                  className="w-full text-2xl font-bold bg-transparent border-none outline-none text-gray-100 placeholder-gray-500 resize-none"
                  required
                />
              </motion.div>

              {/* Excerpt */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <FileText className="w-5 h-5 text-purple-400" />
                  <label className="text-sm font-medium text-gray-200">
                    Excerpt
                  </label>
                </div>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  placeholder="Write a brief summary that will appear in post previews..."
                  rows={3}
                  className="w-full bg-gray-700/30 border border-gray-600/50 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 resize-none"
                />
              </motion.div>

              {/* Content Editor */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden hover:border-gray-600/50 transition-all duration-300"
                onFocus={() => setActiveSection('content')}
              >
                {/* Toolbar */}
                <div className="border-b border-gray-700/50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Code className="w-5 h-5 text-cyan-400" />
                      <label className="text-sm font-medium text-gray-200">
                        Content *
                      </label>
                    </div>
                    <div className="flex items-center space-x-1">
                      {toolbarButtons.map((button, index) => {
                        const Icon = button.icon;
                        return (
                          <button
                            key={index}
                            type="button"
                            onClick={() => insertMarkdown(button.action)}
                            className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 rounded-lg transition-all duration-300 group relative"
                            title={`${button.tooltip} (${button.shortcut})`}
                          >
                            <Icon className="w-4 h-4" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {preview ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6 min-h-96"
                    >
                      <div className="prose prose-invert prose-blue max-w-none">
                        <div 
                          dangerouslySetInnerHTML={{ 
                            __html: formData.content.replace(/\n/g, '<br>') 
                          }} 
                          className="text-gray-300 leading-relaxed"
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="editor"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleInputChange}
                        placeholder="Write your post content here... You can use Markdown formatting."
                        rows={20}
                        className="w-full p-6 bg-transparent border-none outline-none resize-none font-mono text-sm text-gray-100 placeholder-gray-500 leading-relaxed"
                        required
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Category and Settings */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-300"
              onFocus={() => setActiveSection('meta')}
            >
              <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 text-yellow-400 mr-2" />
                Post Details
              </h3>
              
              <div className="space-y-4">
                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl px-4 py-3 text-gray-100 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                  >
                    <option value="">Select a category</option>
                    {mockCategories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Read Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Estimated Read Time
                  </label>
                  <input
                    type="text"
                    name="readTime"
                    value={formData.readTime}
                    onChange={handleInputChange}
                    placeholder="e.g., 5 min read"
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                  />
                </div>
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center">
                <Tag className="w-5 h-5 text-green-400 mr-2" />
                Tags
              </h3>
              
              {/* Selected Tags */}
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {formData.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-2 text-blue-300 hover:text-blue-100 transition-colors duration-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.span>
                  ))}
                </div>
              )}

              {/* Popular Tags */}
              <div className="mb-4">
                <p className="text-sm text-gray-400 mb-2">Popular tags:</p>
                <div className="flex flex-wrap gap-2">
                  {mockTags.slice(0, 6).map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleAddTag(tag)}
                      className="text-sm text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 px-3 py-1 rounded-lg transition-all duration-300 border border-gray-600/30 hover:border-gray-500/50"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add Custom Tag */}
              <div className="flex">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Add custom tag..."
                  className="flex-1 bg-gray-700/50 border border-gray-600/50 rounded-l-xl px-4 py-2 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag(tagInput.trim())}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-r-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Markdown Help */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6"
            >
              <h3 className="text-sm font-medium text-gray-200 mb-3 flex items-center">
                <Hash className="w-4 h-4 text-orange-400 mr-2" />
                Markdown Quick Reference
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-400">
                  <code className="text-orange-300">**bold**</code>
                  <span>→ <strong className="text-gray-200">bold</strong></span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <code className="text-orange-300">*italic*</code>
                  <span>→ <em className="text-gray-200">italic</em></span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <code className="text-orange-300">`code`</code>
                  <span>→ <code className="text-gray-200 bg-gray-700/50 px-1 rounded">code</code></span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <code className="text-orange-300">[link](url)</code>
                  <span>→ <span className="text-blue-400">link</span></span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;