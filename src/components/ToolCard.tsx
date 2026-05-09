import { Tool } from '../data/tools';

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="card">
      <span className="category">{tool.category}</span>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
    </a>
  );
}
