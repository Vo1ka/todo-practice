import './PaginationControls.css'

    type PaginationProps = {
    currentPage: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
  };
  
const PaginationControls = ({
    currentPage,
    totalItems,
    itemsPerPage,
    onPageChange,
    }: PaginationProps) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
  
    return (
      <div className="pagination">
        <button 
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ←
        </button>
        
        <span>{currentPage} / {totalPages}</span>
        
        <button
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          →
        </button>
      </div>
    );
};

export default PaginationControls;