export default function SortDropdown({ sortBy, sortOrder, onChange }) {
  const handleSortBy = (e) => {
    onChange({ sortBy: e.target.value, sortOrder });
  };

  const handleSortOrder = (e) => {
    onChange({ sortBy, sortOrder: e.target.value });
  };

  return (
    <div className="sort-bar">
      <label>Sort by</label>
      <select value={sortBy} onChange={handleSortBy}>
        <option value="date">Date</option>
        <option value="quantity">Quantity</option>
        <option value="customer_name">Customer Name</option>
      </select>
      <select value={sortOrder} onChange={handleSortOrder}>
        <option value="desc">Desc</option>
        <option value="asc">Asc</option>
      </select>
    </div>
  );
}
