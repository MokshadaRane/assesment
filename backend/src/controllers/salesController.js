const salesService = require('../services/salesService');

function parseArray(param) {
  if (!param) return [];
  if (Array.isArray(param)) return param;
  return param.split(',').map(x => x.trim()).filter(Boolean);
}

exports.getSales = async (req, res) => {
  try {
    const params = {
      page: req.query.page,
      pageSize: req.query.pageSize,
      search: req.query.search,
      sortBy: req.query.sortBy,
      sortOrder: req.query.sortOrder,
      regions: parseArray(req.query.regions),
      genders: parseArray(req.query.genders),
      categories: parseArray(req.query.categories),
      tags: parseArray(req.query.tags),
      paymentMethods: parseArray(req.query.paymentMethods),
      minAge: req.query.minAge,
      maxAge: req.query.maxAge,
      startDate: req.query.startDate,
      endDate: req.query.endDate,
    };

    const data = await salesService.getSales(params);
    res.json(data);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};

exports.getFilterOptions = async (req, res) => {
  try {
    const data = await salesService.getFilterOptions();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};
