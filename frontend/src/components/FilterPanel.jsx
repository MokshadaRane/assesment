export default function FilterPanel({ filters, setFilters, options }) {
  const toggleMulti = (key, value) => {
    const current = new Set(filters[key] || []);
    if (current.has(value)) current.delete(value);
    else current.add(value);
    setFilters((prev) => ({ ...prev, [key]: Array.from(current) }));
  };

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="filter-panel">
      <h3>Filters</h3>

      <div className="filter-section">
        <label>Region</label>
        <div className="chip-container">
          {options.regions.map((r) => (
            <button
              key={r}
              className={
                (filters.regions || []).includes(r) ? 'chip chip-active' : 'chip'
              }
              onClick={() => toggleMulti('regions', r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Gender</label>
        <div className="chip-container">
          {options.genders.map((g) => (
            <button
              key={g}
              className={
                (filters.genders || []).includes(g) ? 'chip chip-active' : 'chip'
              }
              onClick={() => toggleMulti('genders', g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Product Category</label>
        <div className="chip-container">
          {options.categories.map((c) => (
            <button
              key={c}
              className={
                (filters.categories || []).includes(c)
                  ? 'chip chip-active'
                  : 'chip'
              }
              onClick={() => toggleMulti('categories', c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Payment Method</label>
        <div className="chip-container">
          {options.paymentMethods.map((p) => (
            <button
              key={p}
              className={
                (filters.paymentMethods || []).includes(p)
                  ? 'chip chip-active'
                  : 'chip'
              }
              onClick={() => toggleMulti('paymentMethods', p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Tags</label>
        <div className="chip-container">
          {options.tags.map((t) => (
            <button
              key={t}
              className={
                (filters.tags || []).includes(t) ? 'chip chip-active' : 'chip'
              }
              onClick={() => toggleMulti('tags', t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Age Range</label>
        <div className="range-row">
          <input
            type="number"
            placeholder="Min"
            value={filters.minAge || ''}
            onChange={(e) => handleChange('minAge', e.target.value)}
          />
          <span>–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxAge || ''}
            onChange={(e) => handleChange('maxAge', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <label>Date Range</label>
        <div className="range-row">
          <input
            type="date"
            value={filters.startDate || ''}
            onChange={(e) => handleChange('startDate', e.target.value)}
          />
          <span>–</span>
          <input
            type="date"
            value={filters.endDate || ''}
            onChange={(e) => handleChange('endDate', e.target.value)}
          />
        </div>
      </div>
    </aside>
  );
}
