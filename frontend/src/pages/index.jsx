import { useEffect, useState } from 'react';
import { fetchSales, fetchFilterOptions } from '../services/api';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SortDropdown from '../components/SortDropdown';
import SalesTable from '../components/SalesTable';
import Pagination from '../components/Pagination';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    minAge: '',
    maxAge: '',
    startDate: '',
    endDate: '',
  });
  const [sort, setSort] = useState({ sortBy: 'date', sortOrder: 'desc' });
  const [page, setPage] = useState(1);

  const [filterOptions, setFilterOptions] = useState({
    regions: [],
    genders: [],
    categories: [],
    paymentMethods: [],
    tags: [],
  });

  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(false);

  // Load filter options once
  useEffect(() => {
    fetchFilterOptions()
      .then(setFilterOptions)
      .catch(console.error);
  }, []);

  // Load table whenever search/filters/sort/page changes
  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchSales({
          page,
          pageSize: 10,
          search,
          sortBy: sort.sortBy,
          sortOrder: sort.sortOrder,
          regions: filters.regions.join(','),
          genders: filters.genders.join(','),
          categories: filters.categories.join(','),
          tags: filters.tags.join(','),
          paymentMethods: filters.paymentMethods.join(','),
          minAge: filters.minAge || undefined,
          maxAge: filters.maxAge || undefined,
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
        });
        setRows(data.data);
        setPagination(data.pagination);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [search, filters, sort, page]);

  const handleSearchChange = (val) => {
    setPage(1);
    setSearch(val);
  };

  const handleFiltersChange = (newFilters) => {
    setPage(1);
    setFilters(newFilters);
  };

  const handleSortChange = (newSort) => {
    setPage(1);
    setSort(newSort);
  };

  const handlePageChange = (p) => {
    setPage(p);
  };

  return (
    <div className="layout">
      <header className="header">
        <h1>Retail Sales Management</h1>
        <SearchBar value={search} onChange={handleSearchChange} />
      </header>

      <main className="content">
        <FilterPanel
          filters={filters}
          setFilters={handleFiltersChange}
          options={filterOptions}
        />

        <section className="main-panel">
          <div className="top-row">
            <SortDropdown
              sortBy={sort.sortBy}
              sortOrder={sort.sortOrder}
              onChange={handleSortChange}
            />
          </div>

          <SalesTable rows={rows} loading={loading} />

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onChange={handlePageChange}
          />
        </section>
      </main>
    </div>
  );
}
