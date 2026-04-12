// import nextIcon from "../../../public/images/Group 44552.svg";
// import previousIcon from "../../../public/images/Group 44550.svg";

export default function Pagination({ totalPages, setpageNumber, pageNumber }) {
  // const [currentPage, setpageNumber] = useState(1);

  const handlePrev = () => {
    if (pageNumber > 1) setpageNumber(pageNumber - 1);
  };

  const handleNext = () => {
    if (pageNumber < totalPages) setpageNumber(pageNumber + 1);
  };

  // Generate visible pages (3 at a time)
  const getVisiblePages = () => {
    let start = Math.max(pageNumber - 1, 1);
    let end = Math.min(start + 2, totalPages);

    // Adjust start if we’re near the end
    if (end - start < 2) {
      start = Math.max(end - 2, 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex justify-end items-center space-x-2 mt-2 xl:absolute right-22 bottom-5">
      {/* Prev Button */}
      <button
        className="px-3 py-1"
        onClick={handlePrev}
        disabled={pageNumber === 1}
      >
        {/* <img
          src={previousIcon}
          alt="previous"
          className="w-auto h-[50px] 3xl:h-[60px] py-2"
        /> */}
        {"<"}
      </button>

      {/* First Page */}
      {visiblePages[0] > 1 && (
        <>
          <button
            onClick={() => setpageNumber(1)}
            className={`px-3 py-1 rounded ${
              pageNumber === 1
                ? "text-white font-semibold text-sm"
                : "text-[#BEB6C4] text-sm"
            }`}
          >
            1
          </button>
          <span className="px-2">...</span>
        </>
      )}

      {/* Visible Pages */}
      {(visiblePages || []).map((page) => (
        <button
          key={page}
          onClick={() => setpageNumber(page)}
          className={`px-3 py-1 rounded ${
            pageNumber === page
              ? "text-white font-semibold text-sm"
              : "text-[#BEB6C4] text-sm"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Last Page */}
      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          <span className="px-2">...</span>
          <button
            onClick={() => setpageNumber(totalPages)}
            className={`px-3 py-1 rounded ${
              pageNumber === totalPages
                ? "text-white font-semibold text-sm"
                : "text-[#BEB6C4] text-sm"
            }`}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button */}
      <button
        className="px-3 py-1"
        onClick={handleNext}
        disabled={pageNumber === totalPages}
      >
        {/* <img
          src={nextIcon}
          alt="previous"
          className="w-auto h-[50px] 3xl:h-[60px] py-2"
        /> */}
        {">"}
      </button>
    </div>
  );
}
