import Icon from "./Icons.jsx";

function Pagination({ currentPage, totalPages, onPageChange }) {
  // لو في صفحة واحدة بس مفيش داعي نعرض الأرقام
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination-wrap">
      <div className="pagination">
        {/* السابق (السهم اليمين لأن الموقع RTL) */}
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          title="السابق"
        >
          <Icon name="chevronRight" size={22} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            className={page === currentPage ? "active" : ""}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        {/* التالي */}
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          title="التالي"
        >
          <Icon name="chevronLeft" size={22} />
        </button>
      </div>

      <p className="page-info">
        صفحة {currentPage} من {totalPages}
      </p>
    </div>
  );
}

export default Pagination;
