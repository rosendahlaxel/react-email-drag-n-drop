import React from 'react';
import { EmailBlock, EmailLayoutMeta } from '../model/layoutTypes';

interface PropertiesPanelProps {
  selectedBlock: EmailBlock | null;
  onChangeBlock: (updater: (block: EmailBlock) => EmailBlock) => void;
  onRemoveBlock: () => void;
  meta: EmailLayoutMeta;
  onMetaChange: (meta: EmailLayoutMeta) => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedBlock,
  onChangeBlock,
  onRemoveBlock,
  meta,
  onMetaChange,
}) => {
  const updateField = (field: string, value: string | number) => {
    if (!selectedBlock) return;
    onChangeBlock((block) => ({
      ...block,
      data: { ...block.data, [field]: value },
    } as EmailBlock));
  };

  const updateStyles = (field: 'padding' | 'marginBottom' | 'marginTop', value: number) => {
    if (!selectedBlock) return;
    onChangeBlock((block) => ({
      ...block,
      styles: { ...block.styles, [field]: value },
    } as EmailBlock));
  };

  return (
    <div className="properties">
      <h3>Properties</h3>
      <div className="panel-group">
        <label className="field">
          <span>Preview text</span>
          <input value={meta.previewText ?? ''} onChange={(e) => onMetaChange({ ...meta, previewText: e.target.value })} />
        </label>
        <label className="field">
          <span>Background color</span>
          <input value={meta.backgroundColor ?? ''} onChange={(e) => onMetaChange({ ...meta, backgroundColor: e.target.value })} />
        </label>
      </div>

      {!selectedBlock && <p className="muted">Select a block to edit its settings.</p>}

      {selectedBlock && (
        <div className="panel-group">
          <div className="panel-header">
            <strong>{selectedBlock.type.toUpperCase()} Block</strong>
            <button className="ghost" onClick={onRemoveBlock}>
              Remove
            </button>
          </div>

          {selectedBlock.type === 'text' && (
            <>
              <label className="field">
                <span>Content</span>
                <textarea
                  value={selectedBlock.data.content}
                  onChange={(e) => updateField('content', e.target.value)}
                  rows={4}
                />
              </label>
              <label className="field">
                <span>Font size</span>
                <input
                  type="number"
                  value={selectedBlock.data.fontSize}
                  onChange={(e) => updateField('fontSize', Number(e.target.value))}
                />
              </label>
              <label className="field">
                <span>Color</span>
                <input value={selectedBlock.data.color} onChange={(e) => updateField('color', e.target.value)} />
              </label>
              <label className="field">
                <span>Alignment</span>
                <select value={selectedBlock.data.align} onChange={(e) => updateField('align', e.target.value)}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </label>
            </>
          )}

          {selectedBlock.type === 'image' && (
            <>
              <label className="field">
                <span>Image URL</span>
                <input value={selectedBlock.data.url} onChange={(e) => updateField('url', e.target.value)} />
              </label>
              <label className="field">
                <span>Alt text</span>
                <input value={selectedBlock.data.alt} onChange={(e) => updateField('alt', e.target.value)} />
              </label>
              <div className="field-grid">
                <label className="field">
                  <span>Width</span>
                  <input
                    type="number"
                    value={selectedBlock.data.width ?? ''}
                    onChange={(e) => updateField('width', Number(e.target.value))}
                  />
                </label>
                <label className="field">
                  <span>Height</span>
                  <input
                    type="number"
                    value={selectedBlock.data.height ?? ''}
                    onChange={(e) => updateField('height', Number(e.target.value))}
                  />
                </label>
              </div>
              <label className="field">
                <span>Alignment</span>
                <select value={selectedBlock.data.align} onChange={(e) => updateField('align', e.target.value)}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </label>
            </>
          )}

          {selectedBlock.type === 'button' && (
            <>
              <label className="field">
                <span>Label</span>
                <input value={selectedBlock.data.label} onChange={(e) => updateField('label', e.target.value)} />
              </label>
              <label className="field">
                <span>URL</span>
                <input value={selectedBlock.data.url} onChange={(e) => updateField('url', e.target.value)} />
              </label>
              <label className="field">
                <span>Alignment</span>
                <select value={selectedBlock.data.align} onChange={(e) => updateField('align', e.target.value)}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </label>
              <div className="field-grid">
                <label className="field">
                  <span>Button color</span>
                  <input
                    value={selectedBlock.data.backgroundColor}
                    onChange={(e) => updateField('backgroundColor', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Text color</span>
                  <input value={selectedBlock.data.color} onChange={(e) => updateField('color', e.target.value)} />
                </label>
              </div>
              <div className="field-grid">
                <label className="field">
                  <span>Padding X</span>
                  <input
                    type="number"
                    value={selectedBlock.data.paddingX}
                    onChange={(e) => updateField('paddingX', Number(e.target.value))}
                  />
                </label>
                <label className="field">
                  <span>Padding Y</span>
                  <input
                    type="number"
                    value={selectedBlock.data.paddingY}
                    onChange={(e) => updateField('paddingY', Number(e.target.value))}
                  />
                </label>
              </div>
            </>
          )}

          {selectedBlock.type === 'divider' && (
            <>
              <label className="field">
                <span>Thickness</span>
                <input
                  type="number"
                  value={selectedBlock.data.thickness}
                  onChange={(e) => updateField('thickness', Number(e.target.value))}
                />
              </label>
              <label className="field">
                <span>Color</span>
                <input value={selectedBlock.data.color} onChange={(e) => updateField('color', e.target.value)} />
              </label>
            </>
          )}

          {selectedBlock.type === 'header' && (
            <>
              <label className="field">
                <span>Brand name</span>
                <input value={selectedBlock.data.brand} onChange={(e) => updateField('brand', e.target.value)} />
              </label>
              <label className="field">
                <span>Logo URL</span>
                <input value={selectedBlock.data.logoUrl ?? ''} onChange={(e) => updateField('logoUrl', e.target.value)} />
              </label>
              <label className="field">
                <span>Nav links (comma separated)</span>
                <input
                  value={selectedBlock.data.navItems.join(', ')}
                  onChange={(e) =>
                    onChangeBlock((block) => ({
                      ...block,
                      data: { ...block.data, navItems: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) },
                    } as EmailBlock))
                  }
                />
              </label>
            </>
          )}

          {selectedBlock.type === 'footer' && (
            <>
              <label className="field">
                <span>Footer text</span>
                <textarea value={selectedBlock.data.text} onChange={(e) => updateField('text', e.target.value)} rows={3} />
              </label>
              <label className="field">
                <span>Address</span>
                <textarea
                  value={selectedBlock.data.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  rows={2}
                />
              </label>
              <label className="field">
                <span>Unsubscribe URL</span>
                <input
                  value={selectedBlock.data.unsubscribeUrl}
                  onChange={(e) => updateField('unsubscribeUrl', e.target.value)}
                />
              </label>
            </>
          )}

          <div className="panel-header">
            <strong>Spacing</strong>
          </div>
          <div className="field-grid">
            <label className="field">
              <span>Padding</span>
              <input
                type="number"
                value={selectedBlock.styles?.padding ?? 0}
                onChange={(e) => updateStyles('padding', Number(e.target.value))}
              />
            </label>
            <label className="field">
              <span>Margin top</span>
              <input
                type="number"
                value={selectedBlock.styles?.marginTop ?? 0}
                onChange={(e) => updateStyles('marginTop', Number(e.target.value))}
              />
            </label>
            <label className="field">
              <span>Margin bottom</span>
              <input
                type="number"
                value={selectedBlock.styles?.marginBottom ?? 0}
                onChange={(e) => updateStyles('marginBottom', Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertiesPanel;
