# Contributing to Platinum Hosting 🤝

Thank you for your interest in contributing to Platinum Hosting! We welcome contributions from the community and are excited to see what you'll bring to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Issue Guidelines](#issue-guidelines)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please be respectful and constructive in all interactions.

### Our Standards

- **Be Respectful**: Treat everyone with respect and kindness
- **Be Constructive**: Provide helpful feedback and suggestions
- **Be Inclusive**: Welcome newcomers and different perspectives
- **Be Professional**: Maintain a professional tone in all communications

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm**, **yarn**, **pnpm**, or **bun**
- **Git**
- **Code Editor** (VS Code recommended)

### Development Setup

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub, then clone your fork
   git clone https://github.com/your-username/platinumhosting.git
   cd platinumhosting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Fill in your ICDSoft API credentials
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ How to Contribute

### Types of Contributions

We welcome various types of contributions:

- 🐛 **Bug Fixes**: Fix issues or improve stability
- ✨ **New Features**: Add new functionality
- 📚 **Documentation**: Improve or add documentation
- 🎨 **UI/UX**: Improve user interface and experience
- ⚡ **Performance**: Optimize code performance
- 🧪 **Testing**: Add or improve tests
- 🔧 **Tooling**: Improve development tools and workflows

### Areas for Contribution

#### High Priority
- [ ] Shopping cart functionality
- [ ] User authentication system
- [ ] Payment integration
- [ ] Domain transfer features
- [ ] SSL certificate management

#### Medium Priority
- [ ] Advanced domain search filters
- [ ] User dashboard improvements
- [ ] Email notifications
- [ ] Analytics integration
- [ ] Mobile app development

#### Low Priority
- [ ] Performance optimizations
- [ ] Additional payment methods
- [ ] Multi-language support
- [ ] Advanced hosting features
- [ ] API rate limiting

## 📝 Pull Request Process

### Before Submitting

1. **Check existing issues** to avoid duplicate work
2. **Discuss major changes** by opening an issue first
3. **Follow coding standards** outlined below
4. **Write tests** for new functionality
5. **Update documentation** as needed

### Submitting a Pull Request

1. **Ensure your branch is up to date**
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Make your changes**
   - Keep commits focused and atomic
   - Write clear, descriptive commit messages
   - Follow conventional commit format when possible

3. **Test your changes**
   ```bash
   npm run test          # Run tests
   npm run lint          # Check linting
   npm run type-check    # TypeScript validation
   npm run build         # Ensure it builds
   ```

4. **Push and create PR**
   ```bash
   git push origin your-feature-branch
   # Create PR through GitHub interface
   ```

### PR Requirements

- ✅ **Clear description** of what the PR does
- ✅ **Reference related issues** (e.g., "Fixes #123")
- ✅ **Include screenshots** for UI changes
- ✅ **Pass all checks** (tests, linting, build)
- ✅ **Update documentation** if needed
- ✅ **No merge conflicts**

### PR Template

```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🐛 Issue Guidelines

### Before Creating an Issue

1. **Search existing issues** to avoid duplicates
2. **Check documentation** and FAQ
3. **Try the latest version**

### Issue Types

#### Bug Reports
```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Environment**
- OS: [e.g., Windows, macOS, Linux]
- Browser: [e.g., Chrome, Firefox, Safari]
- Version: [e.g., 1.0.0]
```

#### Feature Requests
```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why this feature would be useful

**Proposed Solution**
How you envision this working

**Alternatives**
Other solutions you've considered
```

## 💻 Coding Standards

### General Guidelines

- **Use TypeScript** for all new code
- **Follow React best practices**
- **Use functional components** with hooks
- **Implement proper error handling**
- **Write self-documenting code**

### Code Style

#### TypeScript/JavaScript
```typescript
// ✅ Good
interface UserData {
  id: string;
  name: string;
  email: string;
}

const fetchUserData = async (userId: string): Promise<UserData> => {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// ❌ Avoid
const fetchUserData = (userId) => {
  fetch(`/api/users/${userId}`).then(response => response.json());
};
```

#### React Components
```tsx
// ✅ Good
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// ❌ Avoid
export default function Button(props) {
  return <button {...props} />;
}
```

#### Naming Conventions

- **Files**: `kebab-case` (e.g., `domain-search-form.tsx`)
- **Components**: `PascalCase` (e.g., `DomainSearchForm`)
- **Variables/Functions**: `camelCase` (e.g., `handleSubmit`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`)
- **Types/Interfaces**: `PascalCase` (e.g., `UserData`)

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── domains/        # Domain-specific components
│   ├── shared/         # Shared components
│   └── ui/            # Base UI components
├── hooks/              # Custom React hooks
├── libs/              # Utility libraries
│   ├── schemas/       # Zod validation schemas
│   └── constants/     # App constants
├── services/          # API services
└── types/            # TypeScript type definitions
```

## 🧪 Testing

### Testing Requirements

- **Unit tests** for all utility functions
- **Component tests** for React components
- **Integration tests** for API endpoints
- **E2E tests** for critical user flows

### Testing Tools

- **Vitest**: Unit testing framework
- **React Testing Library**: Component testing
- **Playwright**: E2E testing

### Test Examples

```typescript
// Component test
import { render, screen, fireEvent } from '@testing-library/react';
import { DomainSearchForm } from './domain-search-form';

describe('DomainSearchForm', () => {
  it('calls onSearch when form is submitted', () => {
    const mockOnSearch = jest.fn();
    render(<DomainSearchForm onSearch={mockOnSearch} isSearching={false} />);
    
    const input = screen.getByPlaceholderText(/enter domain/i);
    const button = screen.getByRole('button', { name: /search/i });
    
    fireEvent.change(input, { target: { value: 'example.com' } });
    fireEvent.click(button);
    
    expect(mockOnSearch).toHaveBeenCalledWith('example.com', 'single');
  });
});
```

## 📚 Documentation

### Documentation Requirements

- **Component documentation** with props and usage examples
- **API documentation** for all endpoints
- **README updates** for new features
- **Inline comments** for complex logic

### Documentation Style

```typescript
/**
 * Searches for domain availability using ICDSoft API
 * 
 * @param domain - The domain name to search (e.g., 'example.com')
 * @param searchType - Type of search ('single' or 'bulk')
 * @returns Promise resolving to search results
 * 
 * @example
 * ```typescript
 * const results = await searchDomains('example.com', 'single');
 * console.log(results[0].available); // true or false
 * ```
 */
export const searchDomains = async (
  domain: string,
  searchType: 'single' | 'bulk'
): Promise<DomainResult[]> => {
  // Implementation
};
```

## 🎯 Development Workflow

### Git Workflow

1. **Main branch**: Production-ready code
2. **Feature branches**: New features (`feature/feature-name`)
3. **Bugfix branches**: Bug fixes (`bugfix/bug-description`)
4. **Hotfix branches**: Critical fixes (`hotfix/critical-fix`)

### Commit Messages

Follow conventional commit format:

```bash
# Features
git commit -m "feat: add domain search validation"

# Bug fixes
git commit -m "fix: resolve search input clearing issue"

# Documentation
git commit -m "docs: update API integration guide"

# Styling
git commit -m "style: improve button hover states"

# Refactoring
git commit -m "refactor: extract domain validation logic"
```

## 🚀 Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Tagged release
- [ ] Deployment verified

## 📞 Getting Help

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Email**: [youssef201.dev@gmail.com](mailto:youssef201.dev@gmail.com)

### Response Times

- **Bug reports**: Within 48 hours
- **Feature requests**: Within 1 week
- **Pull requests**: Within 72 hours

## 🙏 Recognition

Contributors will be:

- **Listed in CONTRIBUTORS.md**
- **Mentioned in release notes**
- **Given credit in project documentation**

Thank you for contributing to Platinum Hosting! 🎉

---

*This guide is living documentation and will be updated as the project evolves.*
