import { memo } from "react";
import styled from "@emotion/styled";
import { ChevronLeft, ChevronRight } from "lucide-react";

const S = {
  PaginationContainer: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 24px;
    background: var(--surface);
    border-left: 0.5px solid var(--border);
    border-right: 0.5px solid var(--border);
    border-bottom: 0.5px solid var(--border);
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;

    @media (max-width: 640px) {
      flex-direction: column;
      justify-content: center;
      padding: 16px;
    }
  `,
  LimitSelectorWrapper: styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    .limit-label {
      font-size: 13px;
      color: var(--muted);
      white-space: nowrap;
    }
  `,
  LimitSelect: styled.select`
    appearance: none;
    background-color: var(--surface2);
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 16px;
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 6px;
    padding: 0 32px 0 12px;
    height: 32px;
    font-size: 13px;
    cursor: pointer;
    outline: none;
    transition: all 0.2s;

    &:hover {
      border-color: var(--accent);
    }

    &:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-light);
    }
  `,
  PagesGroup: styled.div`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  `,
  PageButton: styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 32px;
    padding: 0 6px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      border-color: var(--accent);
      color: var(--accent);
    }

    &.active {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  Ellipsis: styled.span`
    color: var(--muted);
    font-size: 13px;
    padding: 0 4px;
  `,
};

const Pagination = memo(({
  currentPage,
  totalPages,
  onPageChange,
  limit,
  onLimitChange,
  limitOptions = [],
}) => {
  if (totalPages <= 1 && (!limitOptions || limitOptions.length === 0))
    return null;

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        );
      }
    }
    return pages;
  };

  return (
    <S.PaginationContainer>
      {limitOptions.length > 0 && (
        <S.LimitSelectorWrapper>
          <span className="limit-label">Rows per page:</span>
          <S.LimitSelect
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
          >
            {limitOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </S.LimitSelect>
        </S.LimitSelectorWrapper>
      )}

      {totalPages > 1 && (
        <S.PagesGroup>
          <S.PageButton
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </S.PageButton>

          {getPageNumbers().map((page, index) => {
            if (page === "...") {
              return <S.Ellipsis key={`ellipsis-${index}`}>...</S.Ellipsis>;
            }
            return (
              <S.PageButton
                key={page}
                className={page === currentPage ? "active" : ""}
                onClick={() => onPageChange(page)}
              >
                {page}
              </S.PageButton>
            );
          })}

          <S.PageButton
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </S.PageButton>
        </S.PagesGroup>
      )}
    </S.PaginationContainer>
  );
});

Pagination.displayName = "Pagination";

export default Pagination;
