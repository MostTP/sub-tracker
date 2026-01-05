import { Line } from 'react-chartjs-2';
import React from 'react';

const data = {
  labels: ['January', 'February', 'March', 'April'],
  datasets: [
    {
      label: 'Subscription Cost',
      data: [65, 59, 80, 81],
      fill: false,
      backgroundColor: 'rgba(75,192,192,1)',
      borderColor: 'rgba(75,192,192,1)',
    },
  ],
};

const ChartComponent = () => {
    return(
  <div>
    <h2> Monthly Expense Breakdown</h2>
    <Line data={data} />
  </div>
)};

export default ChartComponent;
