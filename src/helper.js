export default function formatDateRange(date, includeTime = false) {
  if (!date) return;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  if (includeTime) {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    // Exact datetime
    // return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    const resultDate = `${year}-${month}-${day} 00:00:00`;
    return { resultDate };
  }

  // If only date is passed, return full-day range
  const resultDate = `${year}-${month}-${day} 00:00:00`;
  // const toDate = `${year}-${month}-${day} 23:59:59`;
  console.log("Formatted date range:", { resultDate });
  return { resultDate };
}

export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value || 0);
};

export const formatCompactINR = (num) => {
  if (!num) return "₹0";

  const abs = Math.abs(num);

  if (abs >= 10000000) {
    return `₹${(num / 10000000).toFixed(1)}Cr`;
  }

  if (abs >= 100000) {
    return `₹${(num / 100000).toFixed(1)}L`;
  }

  if (abs >= 1000) {
    return `₹${(num / 1000).toFixed(1)}K`;
  }

  return `₹${num}`;
};
