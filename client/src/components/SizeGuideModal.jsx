import Modal from './Modal';

const UNISEX_SIZES = [
  { size: 'XS', chest: '36"', shoulder: '16.5"', length: '38"' },
  { size: 'S', chest: '38"', shoulder: '17.5"', length: '40"' },
  { size: 'M', chest: '40"', shoulder: '18.5"', length: '42"' },
  { size: 'L', chest: '42"', shoulder: '19.5"', length: '43.5"' },
  { size: 'XL', chest: '45"', shoulder: '20.5"', length: '45"' },
  { size: 'XXL', chest: '48"', shoulder: '21.5"', length: '46"' },
];

export default function SizeGuideModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Unisex Size & Fabric Guide" wide>
      <div className="size-guide">
        <p className="size-guide__intro">
          All garment measurements are in inches for a relaxed, unisex atelier drape. For
          custom sizing or unstitched fabric cutting, ask our tailoring desk.
        </p>

        <div className="size-table-wrap">
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Shoulder</th>
                <th>Kurta / Shirt Length</th>
              </tr>
            </thead>
            <tbody>
              {UNISEX_SIZES.map((row) => (
                <tr key={row.size}>
                  <td><strong>{row.size}</strong></td>
                  <td>{row.chest}</td>
                  <td>{row.shoulder}</td>
                  <td>{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="size-guide__meters">
          <h4>Unstitched Fabric Meterage Guide</h4>
          <ul>
            <li><strong>2.5m:</strong> Single kurta / shirt</li>
            <li><strong>4.0m – 4.5m:</strong> Standard 2-piece suit / shalwar kameez</li>
            <li><strong>5.0m+:</strong> Relaxed / oversized tailoring or tall fit</li>
          </ul>
        </div>
      </div>
    </Modal>
  );
}
