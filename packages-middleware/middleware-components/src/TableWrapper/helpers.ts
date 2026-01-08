export const generatePagination = (
  totalItems: number,
  currentPage: number,
  pageSize: number
) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  let startPage: any = 0;
  let endPage: any = 0;
  if (totalPages <= 5) {
    startPage = 1;
    endPage = totalPages;
  } else if (currentPage <= 2) {
    startPage = 1;
    endPage = 5;
  } else if (currentPage + 3 >= totalPages) {
    startPage = totalPages - 4;
    endPage = totalPages;
  } else {
    startPage = currentPage - 2;
    endPage = currentPage + 2;
  }

  const startIndex = currentPage >= 4 ? 1 : null;
  const mapingPage = [...Array(endPage + 1 - startPage).keys()];
  const pages = mapingPage.map((_idx) => startPage + _idx);

  return {
    currentPage: currentPage,
    pageSize: pageSize,
    totalPages: totalPages,
    startPage: startPage,
    endPage: endPage,
    startIndex: startIndex,
    pages: pages
  };
};