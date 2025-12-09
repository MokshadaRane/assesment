export default function Pagination({ page, totalPages, onChange }) {
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <div className="pagination">
      <button disabled={prevDisabled} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>
        Page {page} of {totalPages || 1}
      </span>
      <button disabled={nextDisabled} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
