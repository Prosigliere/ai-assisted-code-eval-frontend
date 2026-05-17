import Markdown from 'react-markdown';

// Operator-authored content, but treat links defensively anyway: open in a new
// tab with no referrer / window.opener access.
const components = {
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

// Default export so it can be code-split via React.lazy — react-markdown and
// its remark/micromark tree only load when the dialog is opened.
export default function GuidelineMarkdown({ content }: { content: string }) {
  return <Markdown components={components}>{content}</Markdown>;
}
