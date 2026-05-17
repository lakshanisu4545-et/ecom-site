import React from 'react';

export default function SidebarFilter({ filters, setFilters }) {
  const handleCheckboxChange = (type, value) => {
    setFilters(prev => {
      const current = prev[type];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  return (
    <aside className="card" style={{ padding: '1.5rem', alignSelf: 'start' }}>
      <div className="filter-section">
        <h4 className="filter-title">Category</h4>
        {['Clothing', 'Shoes', 'Accessories', 'Electronics'].map(cat => (
          <label key={cat} className="filter-label">
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.categories.includes(cat)}
              onChange={() => handleCheckboxChange('categories', cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Brand</h4>
        {['Nike', "Levi's", 'Fossil', 'Uniqlo', 'Sony', 'Adidas', 'Coach'].map(brand => (
          <label key={brand} className="filter-label">
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.brands.includes(brand)}
              onChange={() => handleCheckboxChange('brands', brand)}
            />
            {brand}
          </label>
        ))}
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Size</h4>
        <div className="badge-group">
          {['S', 'M', 'L', 'XL', '8', '9', '10', '11', '12', 'One Size'].map(size => (
            <button
              key={size}
              className={`size-badge ${filters.sizes.includes(size) ? 'active' : ''}`}
              onClick={() => handleCheckboxChange('sizes', size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Color</h4>
        <div className="badge-group">
          {['White', 'Black', 'Blue', 'Red', 'Brown', 'Grey', 'Silver', 'Navy'].map(color => (
            <div
              key={color}
              className={`color-swatch ${filters.colors.includes(color) ? 'active' : ''}`}
              style={{ backgroundColor: color.toLowerCase(), border: color === 'White' ? '1px solid #ccc' : 'none' }}
              onClick={() => handleCheckboxChange('colors', color)}
              title={color}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}