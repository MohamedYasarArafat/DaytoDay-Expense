import * as echarts from "echarts";
import { useEffect, useRef } from "react";

export default function BarCharts({ rowData, incomeTotal, expenseTotal }) {
  const chartRef = useRef(null);
  console.log("Row Data in BarCharts:", rowData);
  useEffect(() => {
    const myChart = echarts.init(chartRef.current);

    const option = {
      xAxis: {
        type: "category",
        data: ["Income", "Expense"],
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          data: [incomeTotal, expenseTotal],
          type: "bar",
          itemStyle: {
            color: (params) => {
              const dataIndex = params.dataIndex;
              return dataIndex === 0 ? "#4caf50" : "#f44336"; // Green for income, Red for expense
            },
          },
        },
      ],
    };
    myChart.setOption(option);
    window.addEventListener("resize", myChart.resize);
    return () => {
      myChart.dispose();
    };
  }, []);

  return <div ref={chartRef} style={{ width: "100%", height: "400px" }}></div>;
}
