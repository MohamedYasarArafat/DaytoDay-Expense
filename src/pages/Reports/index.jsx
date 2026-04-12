import { AgGridReact } from "ag-grid-react"; // React Data Grid Component
import { useCallback, useEffect, useRef, useState } from "react";
import { getDashboardData } from "../../Constants/apiServices";
import { apiUrls } from "../../Constants/apiURL";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import Styles from "./agGrid.module.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import DateFilter from "./dateFilter";
import DatePicker from "react-datepicker";
import formatDateRange, { formatCompactINR } from "../../helper";
import PieCharts from "./pieCharts";
import BarCharts from "./barCharts";
import Pagination from "../../components/pagination/pagination";

const Reports = () => {
  const gridRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const user = useSelector((state) => state.user);
  const [mode, setMode] = useState("day");
  const [date, setDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [incomeTotal, setIncomeTotal] = useState(0);
  const [expenseTotal, setExpenseTotal] = useState(0);
  const lastPage = useRef(null);
  const [listView, setlistView] = useState(false);
  const [count, setcount] = useState(0);
  const [pageNumber, setpageNumber] = useState(1);
  const [colDefs] = useState([
    {
      field: "title",
      headerName: "Title",
      cellStyle: { textAlign: "left" },
      filter: "agTextColumnFilter",
    },
    {
      field: "user_name",
      headerName: "User Name",
      cellStyle: { textAlign: "left" },
      filter: "agTextColumnFilter",
    },
    {
      field: "amount",
      headerName: "Amount",
      cellStyle: { textAlign: "left" },
      // valueFormatter: (params) => "₹ " + params.value,
      filter: "agNumberColumnFilter",
    },
    {
      field: "category_name",
      headerName: "Category",
      filter: "agTextColumnFilter",
      cellRenderer: (params) => {
        const color = params.data?.category_color; // e.g. "#FF5733" or "bg-red-500"
        const name = params.value;

        // If your DB stores hex codes:
        if (color?.startsWith("#")) {
          return (
            <span className="flex items-center">
              <span
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: color }}
              ></span>
              {name}
            </span>
          );
        }

        // If your DB stores Tailwind classes (like "bg-red-500"):
        return (
          <span className="flex items-center">
            <span className={`w-3 h-3 rounded-full mr-2 ${color}`}></span>
            {name}
          </span>
        );
      },
    },
    {
      field: "type",
      headerName: "Type",
      cellStyle: { textAlign: "left" },
      cellRenderer: (params) => {
        const value = params.value?.toLowerCase();
        const color = value === "income" ? "green" : "red";
        return (
          <span
            style={{
              display: "inline-block",
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: color,
            }}
          ></span>
        );
      },
    },
    { field: "description", cellStyle: { textAlign: "left" } },
  ]);

  const defaultColDef = {
    flex: 1,
    // filter: "agTextColumnFilter",
    // suppressHeaderMenuButton: true,
    // suppressHeaderContextMenu: true,
    // headerClass: "bg-gray-800 text-white font-bold border-none",
  };

  const getReportData = async (
    page = 1,
    pageSize = 15,
    type = "",
    mode,
    fromDate,
    toDate,
  ) => {
    // console.log("Raw dates:", { fromDate, toDate });
    const toDate_ = toDate ? formatDateRange(toDate, true)?.resultDate : null; // <-- not "null"

    const fromDate_ = fromDate
      ? formatDateRange(fromDate, true)?.resultDate
      : null; // <-- not "null"

    // console.log("Formatted dates:", { fromDate_, toDate_ });

    let url = `dashboard${apiUrls?.getReport}?type=${type}&page=${page}&pageSize=${pageSize}`;
    // if (user?.user_id) url += `&userId=${user?.user_id}`;

    if (mode) url += `&mode=${mode}`;
    if (fromDate_) url += `&fromDate=${fromDate_}`;
    if (toDate_) url += `&toDate=${toDate_}`;
    const res = await getDashboardData(url);

    if (res?.status === 200) {
      const { totals, data, count } = res || {};
      setRowData(data);
      const pageSize = 15;
      setcount(Math.ceil(count / pageSize));
      setIncomeTotal(parseInt(totals?.[0]?.total_income) || 0);
      setExpenseTotal(parseInt(totals?.[0]?.total_expense) || 0);
    } else {
      toast.error(
        res?.message || "Failed to load categories. Please try again.",
      );
    }
  };

  useEffect(() => {
    getReportData(pageNumber, 15, "", mode, date);
  }, [pageNumber]);

  const fetchData = async (currentPage, pageSize) => {
    await getReportData(currentPage, pageSize, "", "day", date);
  };

  const exportToPDF = () => {
    const doc = new jsPDF("landscape"); // orientation: portrait or landscape

    // Custom header
    doc.setFontSize(18);
    doc.setTextColor(40);
    doc.text("Dashboard Report", 14, 20);

    // Get column headers and fields
    const colDefs = gridRef.current.api.getColumnDefs();
    const columns = colDefs.map((col) => col.headerName);
    const fields = colDefs.map((col) => col.field);

    // Get row data
    const rows = [];
    gridRef.current.api.forEachNode((node) => {
      rows.push(fields.map((field) => node.data[field]));
    });

    // Styled table
    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 30,
      styles: {
        fontSize: 10,
        textColor: [50, 50, 50],
        fillColor: [240, 240, 240], // default cell background
      },
      headStyles: {
        fillColor: [22, 160, 133], // teal header
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245], // zebra striping
      },
      margin: { left: 14, right: 14 },
    });

    // Custom footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.width - 30,
        doc.internal.pageSize.height - 10,
      );
    }

    doc.save("dashboard-report.pdf");
  };

  // const onPaginationChanged = async () => {
  //   if (!gridRef.current?.api) return;

  //   const api = gridRef.current.api;
  //   const currentPage = api.paginationGetCurrentPage() + 1;

  //   if (lastPage.current === currentPage) return;

  //   lastPage.current = currentPage;

  //   const pageSize = api.paginationGetPageSize();

  //   fetchData(currentPage, pageSize);
  // };

  return (
    <>
      <div className="w-full p-2 bg-[#151a28]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-4">
          {/* Title */}
          <div className="text-md md:text-lg font-bold text-gray-300">
            Dashboard
          </div>

          {/* Right Section */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full md:w-auto">
            {/* Stats */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 text-sm">
              <p className="text-gray-200">
                Available Balance{" "}
                <span className="text-green-400 font-semibold">
                  {formatCompactINR((incomeTotal || 0) - (expenseTotal || 0))}
                </span>
              </p>

              <p className="text-gray-200">
                Income (Credit){" "}
                <span className="text-blue-400 font-semibold">
                  {formatCompactINR(incomeTotal || 0)}
                </span>
              </p>

              <p className="text-gray-200">
                Expense (Debit){" "}
                <span className="text-red-400 font-semibold">
                  {formatCompactINR(expenseTotal || 0)}
                </span>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-3 py-1 rounded bg-[#1f2637] text-gray-300 hover:bg-[#2b344a] text-sm"
              >
                Filters
              </button>

              <button
                onClick={() => exportToPDF()}
                className="px-3 py-1 rounded bg-[#1f2637] text-gray-300 hover:bg-[#2b344a] text-sm"
              >
                Export
              </button>

              <button
                onClick={() => setlistView(!listView)}
                className="px-3 py-1 rounded bg-[#1f2637] text-gray-300 hover:bg-[#2b344a] text-sm"
              >
                {!listView ? "Charts" : "Table"}
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mb-4 p-4 bg-[#1f2637] rounded-lg border border-gray-700">
            <div className="flex flex-col gap-4">
              <DateFilter
                setDate={setDate}
                date={date}
                mode={mode}
                setMode={setMode}
                setStartDate={setStartDate}
                setEndDate={setEndDate}
                startDate={startDate}
                endDate={endDate}
                incomeTotal={incomeTotal}
                expenseTotal={expenseTotal}
                getReportData={getReportData}
              />
            </div>
          </div>
        )}

        {/* Content */}
        {!listView ? (
          <div className="w-full rounded-md flex flex-col">
            {/* Grid Scroll Area */}
            <div className="w-full h-[350px] md:h-[450px] overflow-y-auto">
              <AgGridReact
                ref={gridRef}
                className="ag-theme-alpine-dark custom-ag-grid"
                columnDefs={colDefs}
                defaultColDef={defaultColDef}
                suppressPaginationPanel={false}
                theme="legacy"
                rowData={rowData}
              />
            </div>

            {/* Pagination (fixed below) */}
            <div className="mt-3 flex justify-center">
              <Pagination
                totalPages={count}
                setpageNumber={setpageNumber}
                pageNumber={pageNumber}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-4 w-full">
            <div className="w-full lg:w-1/2">
              <PieCharts rowData={rowData} />
            </div>

            <div className="w-full lg:w-1/2">
              <BarCharts
                rowData={rowData}
                incomeTotal={incomeTotal}
                expenseTotal={expenseTotal}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Reports;
