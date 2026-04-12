import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import formatDateRange, {
  formatCompactINR,
  formatCurrency,
} from "../../helper";

export default function DateFilter({
  setDate,
  date,
  mode,
  setMode,
  setStartDate,
  setEndDate,
  startDate,
  endDate,
  incomeTotal,
  expenseTotal,
  getReportData,
}) {
  const balance = (incomeTotal || 0) - (expenseTotal || 0);
  const handlePrev = () => {
    if (mode === "custom") return;

    const newDate = new Date(date);

    if (mode === "day") newDate.setDate(newDate.getDate() - 1);
    if (mode === "month") newDate.setMonth(newDate.getMonth() - 1);
    if (mode === "year") newDate.setFullYear(newDate.getFullYear() - 1);

    setDate(newDate);
    callAPI(newDate, mode);
  };

  const handleNext = () => {
    if (mode === "custom") return;

    const newDate = new Date(date);

    if (mode === "day") newDate.setDate(newDate.getDate() + 1);
    if (mode === "month") newDate.setMonth(newDate.getMonth() + 1);
    if (mode === "year") newDate.setFullYear(newDate.getFullYear() + 1);

    setDate(newDate);
    callAPI(newDate, mode);
  };

  const callAPI = (d, mode) => {
    getReportData(1, 15, "", mode, d);
  };

  const applyCustomFilter = () => {
    if (!startDate || !endDate) {
      alert("Select start and end date");
      return;
    }
    if (startDate > endDate) {
      alert("Start date cannot be greater than end date");
      return;
    }
    if (mode !== "custom") return;
    getReportData(1, 15, "", "custom", new Date(startDate), new Date(endDate));
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Tabs */}
      <div className="flex bg-transparent text-white justify-around py-3 font-semibold">
        <button
          onClick={() => {
            setMode("custom");
            setStartDate(new Date());
            setEndDate(new Date());
            getReportData(1, 15, "", "custom", new Date(), new Date());
          }}
          className={mode === "custom" ? "border-b-4 border-white pb-1" : ""}
        >
          CUSTOM
        </button>

        <button
          onClick={() => {
            setMode("day");
            getReportData(1, 15, "", "day", new Date(), null);
          }}
          className={mode === "day" ? "border-b-4 border-white pb-1" : ""}
        >
          DAILY
        </button>

        <button
          onClick={() => {
            setMode("month");
            getReportData(1, 15, "", "month", new Date(), null);
          }}
          className={mode === "month" ? "border-b-4 border-white pb-1" : ""}
        >
          MONTHLY
        </button>

        <button
          onClick={() => {
            setMode("year");
            getReportData(1, 15, "", "year", new Date(), null);
          }}
          className={mode === "year" ? "border-b-4 border-white pb-1" : ""}
        >
          YEARLY
        </button>
      </div>

      {/* CUSTOM DATE RANGE */}
      {mode === "custom" ? (
        <div className="bg-[#2d3748] p-4 rounded-lg mt-2">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex flex-col">
              <label className="text-sm text-gray-200 mb-1 text-left">
                Start Date
              </label>

              <DatePicker
                selected={startDate}
                onChange={(d) => setStartDate(d)}
                className="bg-[#1f2937] text-white px-3 py-2 rounded border border-gray-600"
                placeholderText="Select start date"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-gray-200 mb-1 text-left">
                End Date
              </label>

              <DatePicker
                selected={endDate}
                onChange={(d) => setEndDate(d)}
                className="bg-[#1f2937] text-white px-3 py-2 rounded border border-gray-600"
                placeholderText="Select end date"
              />
            </div>

            <button
              onClick={() => applyCustomFilter()}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
            >
              Apply
            </button>
          </div>
        </div>
      ) : (
        /* NORMAL DATE FILTER */
        <div className="bg-[#2d3748] p-3 rounded-lg mt-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            {/* Left Section */}
            <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
              <button
                onClick={() => handlePrev()}
                className="text-xl sm:text-2xl px-2"
              >
                ❮
              </button>

              <div className="flex items-center gap-3">
                {mode === "day" ? (
                  <div className="border-2 border-gray-700 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-xl sm:text-2xl font-bold">
                    {date.getDate()}
                  </div>
                ) : (
                  ""
                )}

                <div>
                  <p className="text-base sm:text-lg font-semibold">
                    {mode === "month"
                      ? date.toLocaleString("default", { month: "long" })
                      : ""}
                    {mode === "year" ? date.getFullYear() : ""}
                  </p>

                  <p className="text-gray-100 text-sm sm:text-base">
                    {mode === "day"
                      ? date.toLocaleString("default", { weekday: "long" })
                      : ""}
                  </p>
                </div>
              </div>

              <button onClick={handleNext} className="text-xl sm:text-2xl px-2">
                ❯
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {/* Balance */}
              <div className="bg-[#374151] p-3 rounded-lg">
                <p className="text-gray-200 text-sm">
                  Available Balance {formatCompactINR(balance)}
                </p>
                <p
                  className={`text-lg font-semibold truncate ${
                    balance >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                  title={formatCurrency(balance)}
                >
                  {formatCurrency(balance)}
                </p>
              </div>

              {/* Income */}
              <div className="bg-[#374151] p-3 rounded-lg">
                <p className="text-blue-400 text-sm">
                  Income (Credit) {formatCompactINR(incomeTotal || 0)}
                </p>
                <p
                  className="text-lg font-semibold text-blue-400 truncate"
                  title={formatCurrency(incomeTotal)}
                >
                  {formatCurrency(incomeTotal || 0)}
                </p>
              </div>

              {/* Expense */}
              <div className="bg-[#374151] p-3 rounded-lg">
                <p className="text-red-400 text-sm">
                  Expense (Debit) {formatCompactINR(expenseTotal || 0)}
                </p>
                <p
                  className="text-lg font-semibold text-red-400 truncate"
                  title={formatCurrency(expenseTotal)}
                >
                  {formatCurrency(expenseTotal || 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
