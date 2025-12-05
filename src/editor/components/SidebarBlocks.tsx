import { templates } from '../model/defaultTemplates';
import { BlockType, EmailLayout } from '../model/layoutTypes';

type SidebarBlocksProps = {
  onDragStart: (type: BlockType) => void;
  onTemplateSelect: (layout: EmailLayout) => void;
};

const blocks: { label: string; type: BlockType }[] = [
  { label: 'Text', type: 'text' },
  { label: 'Image', type: 'image' },
  { label: 'Button / CTA', type: 'button' },
  { label: 'Divider', type: 'divider' },
  { label: 'Header', type: 'header' },
  { label: 'Footer', type: 'footer' },
];

const SidebarBlocks = ({ onDragStart, onTemplateSelect }: SidebarBlocksProps) => {
  return (
    <div className="panel sidebar">
      <h3>Blocks</h3>
      {blocks.map((block) => (
        <div
          key={block.type}
          className="block-item"
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData('application/x-email-block', block.type);
            onDragStart(block.type);
          }}
        >
          {block.label}
        </div>
      ))}

      <h3>Templates</h3>
      <div className="template-bar">
        {templates.map((template) => (
          <button key={template.id} className="secondary" onClick={() => onTemplateSelect(template.layout)}>
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SidebarBlocks;
