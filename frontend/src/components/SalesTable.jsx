export default function SalesTable({ rows, loading }) {
  if (loading) {
    return <div className="table-placeholder">Loading...</div>;
  }

  if (!rows || rows.length === 0) {
    return <div className="table-placeholder">No transactions found</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="sales-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Customer ID</th>
            <th>Customer Name</th>
            <th>Phone Number</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Product Category</th>
            <th>Quantity</th>
            <th>Total Amount</th>
            <th>Customer Region</th>
            <th>Product ID</th>
            <th>Employee Name</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.transaction_id}>
              <td>{row.transaction_id}</td>
              <td>{row.date ? row.date.toString().slice(0, 10) : ""}</td>
              <td>{row.customer_id}</td>
              <td>{row.customer_name}</td>
              <td>{row.phone_number}</td>
              <td>{row.gender}</td>
              <td>{row.age}</td>
              <td>{row.product_category}</td>
              <td>{row.quantity}</td>
              <td>{row.total_amount}</td>
              <td>{row.customer_region}</td>
              <td>{row.product_id}</td>
              <td>{row.employee_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
