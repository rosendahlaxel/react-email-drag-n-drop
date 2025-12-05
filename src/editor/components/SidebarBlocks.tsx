import React from 'react';
import { BlockType } from '../model/layoutTypes';

interface SidebarBlocksProps {
  onLoadTemplate: (templateName: string) => void;
  templates: string[];
}

const blocks: { label: string; type: BlockType }[] = [
  { label: 'Text', type: 'text' },
  { label: 'Image', type: 'image' },
  { label: 'Button / CTA', type: 'button' },
  { label: 'Divider', type: 'divider' },
  { label: 'Header', type: 'header' },
  { label: 'Footer', type: 'footer' },
];

const sectionPresets = [
  { label: '1 Column Section', columns: 1 },
  { label: '2 Column Section', columns: 2 },
  { label: '3 Column Section', columns: 3 },
];

const SidebarBlocks: React.FC<SidebarBlocksProps> = ({ onLoadTemplate, templates }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Blocks</h3>
        <p className="muted">Drag into the canvas</p>
      </div>
      <div className="sidebar-group">
        {blocks.map((block) => (
          <div
            key={block.type}
            className="sidebar-item"
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData('application/json', JSON.stringify({ kind: 'new-block', blockType: block.type }))
            }
          >
            {block.label}
          </div>
        ))}
      </div>
      <div className="sidebar-header">
        <h4>Sections</h4>
        <p className="muted">Drag to add layout rows</p>
      </div>
      <div className="sidebar-group">
        {sectionPresets.map((preset) => (
          <div
            key={preset.label}
            className="sidebar-item"
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData('application/json', JSON.stringify({ kind: 'new-section', columns: preset.columns }))
            }
          >
            {preset.label}
          </div>
        ))}
      </div>
      <div className="sidebar-header">
        <h4>Templates</h4>
        <p className="muted">Load a starting point</p>
      </div>
      <div className="sidebar-group">
        {templates.map((name) => (
          <button key={name} className="template-btn" onClick={() => onLoadTemplate(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SidebarBlocks;
