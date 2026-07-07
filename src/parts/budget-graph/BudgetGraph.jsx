import './BudgetGraph.css';
import * as React from 'react';
import { PieChart, pieArcLabelClasses} from '@mui/x-charts/PieChart';


const BudgetGraph = ({ rows }) => {
  if (!rows || rows.length === 0) {
    return <div className="empty-state">No data available</div>;
  } else {
    const TOTAL = rows.map((item) => item.price).reduce((a, b) => a + b, 0);
    const colors = [ '#6CB1F8', '#4CD4A0', '#F7B648', '#F37272', '#A885F8', 
      '#F175B2', '#4FCBC0', '#FA9650', '#8A8CF3', '#A3D950' 
    ];
    let pieData = rows.map((item, index) => ({
      id: item.id,
      value: item.price,
      label: `${item.expense} (${((item.price / TOTAL) * 100).toFixed(1)}%)`,
      color: colors[index % colors.length]
    }))
    ;
  return (
    <PieChart
      series={[
        {
        data: pieData, 
        innerRadius: 80,
        },
      ]}
      margin={{ right: 10, left: 10, top: 0, bottom:150 }}
      width={400}
      height={600}
      slotProps={{
        legend: {
          direction: 'row',
          position: { vertical: 'bottom', horizontal: 'middle' },
          padding: 0,
          labelStyle:{
            fontSize: 16
          },
          itemMarkWidth: 11,
          itemMarkHeight: 10,
        },
      }}
      sx={{
        [`& .${pieArcLabelClasses.root}`]: {
          fill: 'white',
          fontSize: 14,
        },
        ['.MuiChartsLegend-series']: {
          gap: '17px',
        }
      }}
    />
  );
  }
};

export default BudgetGraph;