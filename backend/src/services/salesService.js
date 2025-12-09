const pool = require('../utils/db');

const PAGE_SIZE = 10;

function buildWhereClause(params, values) {
  const {
    search,
    regions,
    genders,
    categories,
    tags,
    paymentMethods,
    minAge,
    maxAge,
    startDate,
    endDate,
  } = params;

  const where = [];

  if (search) {
    where.push('(LOWER(customer_name) LIKE ? OR phone_number LIKE ?)');
    const like = `%${search.toLowerCase()}%`;
    values.push(like, like);
  }

  if (regions.length) {
    where.push(`customer_region IN (${regions.map(() => '?').join(',')})`);
    values.push(...regions);
  }

  if (genders.length) {
    where.push(`gender IN (${genders.map(() => '?').join(',')})`);
    values.push(...genders);
  }

  if (categories.length) {
    where.push(`product_category IN (${categories.map(() => '?').join(',')})`);
    values.push(...categories);
  }

  if (paymentMethods.length) {
    where.push(`payment_method IN (${paymentMethods.map(() => '?').join(',')})`);
    values.push(...paymentMethods);
  }

  if (tags.length) {
    const tagConds = tags.map(() => 'tags LIKE ?').join(' OR ');
    where.push(`(${tagConds})`);
    tags.forEach(t => values.push(`%${t}%`));
  }

  if (minAge) {
    where.push('age >= ?');
    values.push(Number(minAge));
  }

  if (maxAge) {
    where.push('age <= ?');
    values.push(Number(maxAge));
  }

  if (startDate) {
    where.push('date >= ?');
    values.push(startDate);
  }

  if (endDate) {
    where.push('date <= ?');
    values.push(endDate);
  }

  if (!where.length) return { clause: '', values };
  return { clause: 'WHERE ' + where.join(' AND '), values };
}

function getOrderBy(sortBy, sortOrder) {
  const allowed = { date: 'date', quantity: 'quantity', customer_name: 'customer_name' };
  const col = allowed[sortBy] || 'date';
  const dir = sortOrder === 'asc' ? 'ASC' : 'DESC';
  return `ORDER BY ${col} ${dir}`;
}

async function getSales(params) {
  const {
    page = 1,
    pageSize = PAGE_SIZE,
    sortBy = 'date',
    sortOrder = 'desc',
  } = params;

  const values = [];
  const { clause, values: whereValues } = buildWhereClause(params, values);

  const orderBy = getOrderBy(sortBy, sortOrder);
  const limit = Number(pageSize);
  const offset = (Number(page) - 1) * limit;

  const countSql = `SELECT COUNT(*) AS total FROM sales_transactions ${clause}`;
  const [countRows] = await pool.query(countSql, whereValues);
  const total = countRows[0].total;

  const dataSql = `
    SELECT *
    FROM sales_transactions
    ${clause}
    ${orderBy}
    LIMIT ? OFFSET ?
  `;
  const dataValues = [...whereValues, limit, offset];
  const [rows] = await pool.query(dataSql, dataValues);

  return {
    data: rows,
    pagination: {
      page: Number(page),
      pageSize: limit,
      total,
      totalPages: Math.ceil(total / limit),
    }
  };
}

async function getFilterOptions() {
  const queries = [
    'SELECT DISTINCT customer_region AS value FROM sales_transactions',
    'SELECT DISTINCT gender AS value FROM sales_transactions',
    'SELECT DISTINCT product_category AS value FROM sales_transactions',
    'SELECT DISTINCT payment_method AS value FROM sales_transactions',
    'SELECT DISTINCT tags AS value FROM sales_transactions',
  ];

  const [regions, genders, categories, paymentMethods, tagsRows] = await Promise.all(
    queries.map(q => pool.query(q).then(([rows]) => rows))
  );

  const tagSet = new Set();
  tagsRows.forEach(row => {
    if (!row.value) return;
    row.value.split(',').forEach(t => tagSet.add(t.trim()));
  });

  return {
    regions: regions.map(r => r.value).filter(Boolean),
    genders: genders.map(g => g.value).filter(Boolean),
    categories: categories.map(c => c.value).filter(Boolean),
    paymentMethods: paymentMethods.map(p => p.value).filter(Boolean),
    tags: [...tagSet],
  };
}

module.exports = { getSales, getFilterOptions };
