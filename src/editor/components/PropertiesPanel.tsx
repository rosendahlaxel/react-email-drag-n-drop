import { ChangeEvent } from 'react';
import { EmailBlock } from '../model/layoutTypes';

type PropertiesPanelProps = {
  block?: EmailBlock;
  onChange: (updates: Partial<EmailBlock>) => void;
};

const PropertiesPanel = ({ block, onChange }: PropertiesPanelProps) => {
  const handleInput = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numeric = Number(value);
    onChange({ [name]: isNaN(numeric) ? value : numeric } as Partial<EmailBlock>);
  };

  if (!block) {
    return (
      <div className="panel properties">
        <h3>Properties</h3>
        <p className="muted">Select a block to edit its settings.</p>
      </div>
    );
  }

  return (
    <div className="panel properties">
      <h3>Edit {block.type}</h3>
      {'content' in block ? (
        <>
          <label htmlFor="content">Content</label>
          <textarea name="content" value={block.content ?? ''} onChange={handleInput} rows={4} />
        </>
      ) : null}

      {'fontSize' in block ? (
        <>
          <label htmlFor="fontSize">Font Size</label>
          <input name="fontSize" type="number" value={block.fontSize ?? 16} onChange={handleInput} />
        </>
      ) : null}

      {'color' in block ? (
        <>
          <label htmlFor="color">Color</label>
          <input name="color" type="text" value={block.color ?? ''} onChange={handleInput} />
        </>
      ) : null}

      {'url' in block ? (
        <>
          <label htmlFor="url">Image URL</label>
          <input name="url" type="text" value={block.url} onChange={handleInput} />
          <label htmlFor="alt">Alt text</label>
          <input name="alt" type="text" value={block.alt ?? ''} onChange={handleInput} />
        </>
      ) : null}

      {'label' in block ? (
        <>
          <label htmlFor="label">Label</label>
          <input name="label" type="text" value={block.label} onChange={handleInput} />
          <label htmlFor="href">URL</label>
          <input name="href" type="text" value={block.href} onChange={handleInput} />
          {'backgroundColor' in block ? (
            <>
              <label htmlFor="backgroundColor">Background</label>
              <input name="backgroundColor" type="text" value={block.backgroundColor ?? ''} onChange={handleInput} />
            </>
          ) : null}
        </>
      ) : null}

      {'address' in block ? (
        <>
          <label htmlFor="address">Address</label>
          <textarea name="address" value={block.address ?? ''} onChange={handleInput} rows={2} />
          <label htmlFor="unsubscribeText">Unsubscribe text</label>
          <input name="unsubscribeText" type="text" value={block.unsubscribeText ?? ''} onChange={handleInput} />
        </>
      ) : null}

      {'logoUrl' in block ? (
        <>
          <label htmlFor="brandName">Brand Name</label>
          <input name="brandName" type="text" value={block.brandName ?? ''} onChange={handleInput} />
          <label htmlFor="logoUrl">Logo URL</label>
          <input name="logoUrl" type="text" value={block.logoUrl ?? ''} onChange={handleInput} />
        </>
      ) : null}

      <label htmlFor="padding">Padding</label>
      <input name="padding" type="number" value={block.padding ?? 0} onChange={handleInput} />

      <label htmlFor="align">Alignment</label>
      <select name="align" value={block.align ?? 'left'} onChange={handleInput}>
        <option value="left">Left</option>
        <option value="center">Center</option>
        <option value="right">Right</option>
      </select>
    </div>
  );
};

export default PropertiesPanel;
