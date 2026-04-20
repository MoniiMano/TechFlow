// Mock data for the developer community platform
export const mockPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications with Modern Patterns",
    excerpt: "Learn how to structure large React applications using compound components, render props, and custom hooks for better maintainability.",
    content: `# Building Scalable React Applications

When building large React applications, proper architecture becomes crucial. Here are some modern patterns that can help:

## 1. Compound Components Pattern

This pattern allows you to create flexible and reusable components:

\`\`\`jsx
const Modal = ({ children }) => {
  return <div className="modal">{children}</div>;
};

Modal.Header = ({ children }) => <div className="modal-header">{children}</div>;
Modal.Body = ({ children }) => <div className="modal-body">{children}</div>;
Modal.Footer = ({ children }) => <div className="modal-footer">{children}</div>;
\`\`\`

## 2. Custom Hooks for Logic Reuse

Extract complex logic into custom hooks:

\`\`\`jsx
const useApi = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
};
\`\`\`

This approach keeps your components clean and logic reusable across your application.`,
    author: {
      id: 1,
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      bio: "Senior Frontend Developer at TechCorp"
    },
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    tags: ["React", "JavaScript", "Architecture", "Frontend"],
    category: "Tutorial",
    likes: 42,
    comments: 8,
    readTime: "8 min read"
  },
  {
    id: 2,
    title: "Understanding JavaScript Closures: A Deep Dive",
    excerpt: "Demystify one of JavaScript's most powerful features with practical examples and use cases.",
    content: `# Understanding JavaScript Closures

Closures are one of the most powerful and often misunderstood features in JavaScript. Let's break them down:

## What is a Closure?

A closure is created when a function is defined inside another function, allowing the inner function to access variables from the outer function's scope.

\`\`\`javascript
function outerFunction(x) {
  // This is the outer function's scope
  
  function innerFunction(y) {
    // This inner function has access to 'x'
    return x + y;
  }
  
  return innerFunction;
}

const addFive = outerFunction(5);
console.log(addFive(3)); // Output: 8
\`\`\`

## Practical Use Cases

### 1. Data Privacy
\`\`\`javascript
function createCounter() {
  let count = 0;
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
console.log(counter.getCount()); // 0
counter.increment();
console.log(counter.getCount()); // 1
\`\`\`

### 2. Function Factories
\`\`\`javascript
function createMultiplier(multiplier) {
  return function(x) {
    return x * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
\`\`\`

Closures are everywhere in JavaScript - from event handlers to module patterns!`,
    author: {
      id: 2,
      name: "Alex Rodriguez",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      bio: "JavaScript Evangelist & Full Stack Developer"
    },
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    tags: ["JavaScript", "Fundamentals", "Closures", "Programming"],
    category: "Article",
    likes: 67,
    comments: 12,
    readTime: "6 min read"
  },
  {
    id: 3,
    title: "CSS Grid vs Flexbox: When to Use Which?",
    excerpt: "A comprehensive comparison of CSS Grid and Flexbox with practical examples and decision guidelines.",
    content: `# CSS Grid vs Flexbox: The Ultimate Guide

Both CSS Grid and Flexbox are powerful layout systems, but they serve different purposes. Here's when to use each:

## Flexbox: One-Dimensional Layouts

Flexbox is perfect for:
- Navigation bars
- Card layouts
- Centering content
- Distributing space along a single axis

\`\`\`css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
\`\`\`

## CSS Grid: Two-Dimensional Layouts

CSS Grid excels at:
- Complex page layouts
- Magazine-style designs
- Overlapping elements
- Precise positioning

\`\`\`css
.layout {
  display: grid;
  grid-template-areas: 
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }
\`\`\`

## Decision Framework

**Use Flexbox when:**
- Working with a single row or column
- Need to distribute space between items
- Content size determines layout

**Use Grid when:**
- Creating complex 2D layouts
- Need precise control over positioning
- Layout structure is predetermined

## Combining Both

The real power comes from using them together:

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  display: flex;
  flex-direction: column;
}

.card-content {
  flex: 1;
}
\`\`\`

Remember: Grid for layout, Flexbox for components!`,
    author: {
      id: 3,
      name: "Emma Thompson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      bio: "UI/UX Designer & CSS Specialist"
    },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    tags: ["CSS", "Layout", "Grid", "Flexbox", "Design"],
    category: "Guide",
    likes: 89,
    comments: 15,
    readTime: "10 min read"
  },
  {
    id: 4,
    title: "Node.js Performance Optimization Techniques",
    excerpt: "Boost your Node.js application performance with these proven optimization strategies and best practices.",
    content: `# Node.js Performance Optimization

Performance is crucial for Node.js applications. Here are key optimization techniques:

## 1. Use Clustering

Take advantage of multi-core systems:

\`\`\`javascript
const cluster = require('cluster');
const numCPUs = require('os').cpus().length;

if (cluster.isMaster) {
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  cluster.on('exit', (worker) => {
    console.log(\`Worker \${worker.process.pid} died\`);
    cluster.fork();
  });
} else {
  // Worker process
  require('./app.js');
}
\`\`\`

## 2. Implement Caching

Use Redis for caching frequently accessed data:

\`\`\`javascript
const redis = require('redis');
const client = redis.createClient();

async function getCachedData(key) {
  try {
    const cached = await client.get(key);
    if (cached) {
      return JSON.parse(cached);
    }
    
    const data = await fetchFromDatabase(key);
    await client.setex(key, 3600, JSON.stringify(data)); // Cache for 1 hour
    return data;
  } catch (error) {
    console.error('Cache error:', error);
    return await fetchFromDatabase(key);
  }
}
\`\`\`

## 3. Optimize Database Queries

- Use connection pooling
- Implement proper indexing
- Use prepared statements
- Avoid N+1 queries

\`\`\`javascript
// Bad: N+1 query problem
const users = await User.findAll();
for (const user of users) {
  user.posts = await Post.findAll({ where: { userId: user.id } });
}

// Good: Use includes/joins
const users = await User.findAll({
  include: [{ model: Post }]
});
\`\`\`

## 4. Use Compression

Enable gzip compression:

\`\`\`javascript
const compression = require('compression');
app.use(compression());
\`\`\`

## 5. Monitor and Profile

Use tools like:
- \`clinic.js\` for performance profiling
- \`0x\` for flame graphs
- \`autocannon\` for load testing

These optimizations can significantly improve your application's performance and user experience.`,
    author: {
      id: 4,
      name: "Michael Park",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      bio: "Backend Engineer & Performance Specialist"
    },
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    tags: ["Node.js", "Performance", "Backend", "Optimization"],
    category: "Tutorial",
    likes: 156,
    comments: 23,
    readTime: "12 min read"
  },
  {
    id: 5,
    title: "Modern Git Workflow: Best Practices for Teams",
    excerpt: "Streamline your team's development process with these Git workflow strategies and collaboration techniques.",
    content: `# Modern Git Workflow for Teams

Effective Git workflows are essential for team collaboration. Here's a comprehensive guide:

## Git Flow Strategy

### Main Branches
- \`main\`: Production-ready code
- \`develop\`: Integration branch for features

### Supporting Branches
- \`feature/*\`: New features
- \`release/*\`: Prepare releases
- \`hotfix/*\`: Critical production fixes

## Feature Branch Workflow

\`\`\`bash
# Create and switch to feature branch
git checkout -b feature/user-authentication

# Work on your feature
git add .
git commit -m "Add user login functionality"

# Push to remote
git push -u origin feature/user-authentication

# Create pull request for review
\`\`\`

## Commit Message Conventions

Use conventional commits for clarity:

\`\`\`
feat: add user authentication system
fix: resolve login redirect issue
docs: update API documentation
style: format code with prettier
refactor: extract validation logic
test: add unit tests for auth service
chore: update dependencies
\`\`\`

## Code Review Best Practices

### For Authors:
- Keep PRs small and focused
- Write descriptive commit messages
- Add tests for new features
- Update documentation

### For Reviewers:
- Be constructive and specific
- Test the changes locally
- Check for security issues
- Verify test coverage

## Useful Git Commands

\`\`\`bash
# Interactive rebase to clean up commits
git rebase -i HEAD~3

# Squash commits
git reset --soft HEAD~3
git commit -m "Implement user authentication"

# Cherry-pick specific commits
git cherry-pick <commit-hash>

# Stash changes temporarily
git stash push -m "WIP: refactoring auth logic"
git stash pop

# View commit history with graph
git log --oneline --graph --all
\`\`\`

## Branch Protection Rules

Set up branch protection on \`main\`:
- Require pull request reviews
- Require status checks to pass
- Require branches to be up to date
- Restrict pushes to main branch

## Automation with GitHub Actions

\`\`\`yaml
name: CI/CD Pipeline
on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run lint
\`\`\`

A well-defined Git workflow improves code quality, reduces conflicts, and makes collaboration seamless.`,
    author: {
      id: 5,
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      bio: "DevOps Engineer & Git Workflow Expert"
    },
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    tags: ["Git", "Workflow", "Collaboration", "DevOps", "Best Practices"],
    category: "Guide",
    likes: 203,
    comments: 31,
    readTime: "15 min read"
  }
];

export const mockCategories = [
  { id: 1, name: "Tutorial", count: 45, color: "blue" },
  { id: 2, name: "Article", count: 32, color: "green" },
  { id: 3, name: "Guide", count: 28, color: "purple" },
  { id: 4, name: "News", count: 15, color: "orange" },
  { id: 5, name: "Discussion", count: 22, color: "pink" },
];

export const mockTags = [
  "JavaScript", "React", "Node.js", "CSS", "HTML", "TypeScript", 
  "Python", "Git", "DevOps", "Performance", "Security", "Testing",
  "Frontend", "Backend", "Full Stack", "Mobile", "Web Development"
];

export const mockUsers = [
  {
    id: 1,
    name: "Sarah Chen",
    username: "sarahc_dev",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    bio: "Senior Frontend Developer passionate about React and modern web technologies",
    location: "San Francisco, CA",
    website: "https://sarahchen.dev",
    joinDate: "2022-03-15",
    followers: 1250,
    following: 340,
    posts: 28
  }
];