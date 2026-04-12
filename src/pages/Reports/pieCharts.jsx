import * as echarts from "echarts";
import { useEffect, useRef } from "react";

export default function PieCharts({ rowData }) {
  const chartRef = useRef(null);
  console.log("Row Data in PieCharts:", rowData);
  useEffect(() => {
    const myChart = echarts.init(chartRef.current);

    const option = {
      tooltip: {
        trigger: "item",
      },
      legend: {
        top: "5%",
        left: "center",
      },
      series: [
        {
          name: "Day to Day Expense",
          type: "pie",
          radius: ["40%", "70%"],
          avoidLabelOverlap: false,
          padAngle: 5,
          itemStyle: {
            borderRadius: 10,
          },
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: (rowData || []).map((i) => {
            return {
              value: i?.amount,
              name: i?.category_name,
              itemStyle: { color: i?.category_color },
            };
          }),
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
