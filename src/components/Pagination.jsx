import ReactPaginateModule from 'react-paginate';

const ReactPaginate = ReactPaginateModule.default || ReactPaginateModule;

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}) {
  if (totalPages <= 1) return null;

  return (
    <div
      className={`w-full pt-12 pb-6 flex flex-col items-center gap-3 ${
        disabled ? 'opacity-60 pointer-events-none' : ''
      }`}
    >
      <ReactPaginate
        previousLabel="Prev"
        nextLabel="Next"
        breakLabel="..."
        pageCount={totalPages}
        forcePage={currentPage - 1}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={(event) => onPageChange(event.selected + 1)}
        renderOnZeroPageCount={null}
        containerClassName="inline-flex items-center rounded-md border border-[#BDBDBD] overflow-hidden bg-white text-xs sm:text-sm font-bold shadow-xs"
        pageClassName="border-r border-[#E8E8E8] bg-white text-primary hover:bg-[#F9F9F9] transition-colors"
        pageLinkClassName="block px-3.5 sm:px-5 py-4 sm:py-5 cursor-pointer"
        activeClassName="!bg-primary !text-white hover:!bg-primary"
        breakClassName="border-r border-[#E8E8E8] bg-white text-muted"
        breakLinkClassName="block px-3 sm:px-4 py-4 sm:py-5"
        previousClassName="bg-[#F3F3F3] text-[#737373] border-r border-[#E8E8E8] hover:text-dark transition-colors"
        previousLinkClassName="block px-4 sm:px-6 py-4 sm:py-5 cursor-pointer"
        nextClassName="bg-white text-primary hover:bg-[#F9F9F9] transition-colors"
        nextLinkClassName="block px-4 sm:px-6 py-4 sm:py-5 cursor-pointer"
        disabledClassName="opacity-50 pointer-events-none"
      />

      <p className="text-xs font-semibold text-muted">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
}