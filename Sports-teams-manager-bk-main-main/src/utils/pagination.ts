export function getPagination(page: string, perPage: string) {
  if (!page || !perPage) {
    return { pageNum: null, limit: null, skip: null };
  }
  const pageNum = Number(page);
  const limit = Number(perPage);
  const skip = (pageNum - 1) * limit;

  return { pageNum, limit, skip };
}

export function buildOrderBy(query: any) {
  const { sort } = query;
  if (sort) {
    const [sortField, sortOrder] = sort.split('.');
    if (sortField !== 'undefined' && ['asc', 'desc'].includes(sortOrder)) {
      return { [sortField]: sortOrder };
    }
  }
  return undefined;
}
