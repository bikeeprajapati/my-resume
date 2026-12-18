import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReadmeViewer } from '@/components/ReadmeViewer';

describe('Task 5 ReadmeViewer component', () => {
  it('renders Markdown headings and strips unsafe XSS script payloads', () => {
    const markdown = [
      '# System Architecture',
      'Built with FastAPI and FAISS.',
      '<script>window.__xss = true;</script>',
      '[bad link](javascript:alert(1))',
    ].join('\n\n');

    const { container } = render(<ReadmeViewer markdown={markdown} />);

    expect(screen.getByRole('heading', { name: 'System Architecture' })).toBeInTheDocument();
    expect(screen.getByText(/Built with FastAPI and FAISS/i)).toBeInTheDocument();
    expect(container.querySelector('script')).toBeNull();

    const links = Array.from(container.querySelectorAll('a'));
    for (const link of links) {
      expect(link.getAttribute('href') ?? '').not.toMatch(/^javascript:/i);
    }
  });
});
