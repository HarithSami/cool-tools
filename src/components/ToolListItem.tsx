import { Tool } from '../data/tools';

interface ToolListItemProps {
  tool: Tool;
}

export function ToolListItem({ tool }: ToolListItemProps) {
  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="list-item">
      <div>
        <h3>{tool.name}</h3>
      </div>
      <span className="category">{tool.category}</span>
    </a>
  );
}
