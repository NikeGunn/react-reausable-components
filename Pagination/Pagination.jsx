/**
 * 🎯 PAGINATION COMPONENT
 *
 * Navigate through pages of data.
 * Perfect for: tables, lists, search results, galleries
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {number} currentPage - Current active page (1-indexed)
 * @param {number} totalPages - Total number of pages
 * @param {function} onPageChange - Called with new page number
 * @param {number} siblingCount - Number of pages to show on each side (default: 1)
 * @param {boolean} showFirstLast - Show first/last page buttons (default: true)
 * @param {string} size - Size: 'small', 'medium', 'large' (default: 'medium')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Pagination
 * ----------------------------
 * const [currentPage, setCurrentPage] = useState(1);
 * const totalPages = 10;
 *
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={totalPages}
 *   onPageChange={setCurrentPage}
 * />
 *
 * Example 2: With Data Fetching
 * ------------------------------
 * const [page, setPage] = useState(1);
 * const itemsPerPage = 20;
 *
 * useEffect(() => {
 *   fetchData(page, itemsPerPage);
 * }, [page]);
 *
 * <Pagination
 *   currentPage={page}
 *   totalPages={Math.ceil(totalItems / itemsPerPage)}
 *   onPageChange={setPage}
 * />
 *
 * Example 3: Table Pagination
 * ----------------------------
 * const [currentPage, setCurrentPage] = useState(1);
 * const itemsPerPage = 10;
 * const startIndex = (currentPage - 1) * itemsPerPage;
 * const endIndex = startIndex + itemsPerPage;
 * const currentData = allData.slice(startIndex, endIndex);
 *
 * <table>
 *   {currentData.map(item => <tr key={item.id}>...</tr>)}
 * </table>
 *
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={Math.ceil(allData.length / itemsPerPage)}
 *   onPageChange={setCurrentPage}
 *   size="small"
 * />
 *
 * Example 4: More Siblings
 * -------------------------
 * <Pagination
 *   currentPage={page}
 *   totalPages={100}
 *   onPageChange={setPage}
 *   siblingCount={2}
 * />
 */

import './Pagination.css';

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  size = 'medium'
}) {
  const generatePageNumbers = () => {
    const pages = [];
    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    // Always show first page
    if (leftSibling > 1) {
      pages.push(1);
      if (leftSibling > 2) {
        pages.push('...');
      }
    }

    // Show siblings
    for (let i = leftSibling; i <= rightSibling; i++) {
      pages.push(i);
    }

    // Always show last page
    if (rightSibling < totalPages) {
      if (rightSibling < totalPages - 1) {
        pages.push('...');
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = generatePageNumbers();

  const handlePageClick = (page) => {
    if (page !== '...' && page !== currentPage) {
      onPageChange(page);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalPages <= 1) return null;

  return (
    <div className={`pagination pagination-${size}`}>
      {/* First Page Button */}
      {showFirstLast && (
        <button
          className="pagination-btn"
          onClick={() => handlePageClick(1)}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          «
        </button>
      )}

      {/* Previous Button */}
      <button
        className="pagination-btn"
        onClick={handlePrevious}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ‹
      </button>

      {/* Page Numbers */}
      {pages.map((page, index) => (
        <button
          key={index}
          className={`pagination-btn ${page === currentPage ? 'active' : ''} ${page === '...' ? 'dots' : ''}`}
          onClick={() => handlePageClick(page)}
          disabled={page === '...'}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        className="pagination-btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        ›
      </button>

      {/* Last Page Button */}
      {showFirstLast && (
        <button
          className="pagination-btn"
          onClick={() => handlePageClick(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
          »
        </button>
      )}
    </div>
  );
}

export default Pagination;
