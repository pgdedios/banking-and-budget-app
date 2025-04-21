import './BudgetGraph.css';
import * as React from 'react';
import { PieChart, pieArcLabelClasses} from '@mui/x-charts/PieChart';


const BudgetGraph = ({ rows }) => {
    if (!rows || rows.length === 0) {
        return <div>No data available</div>;
    } else {
        const TOTAL = rows.map((item) => item.price).reduce((a, b) => a + b, 0);
        const getArcLabel = (item) => {
            const percent = item.value / TOTAL;
            return `${(percent * 100).toFixed(2)}%`;
        }
        let pieData = rows.map(item => ({
            id: item.id,
            value: item.price,
            label: item.expense,
        }))
        ;
    return (
        <PieChart
            series={[
                {
                data: pieData, 
                arcLabel: getArcLabel,
                },
            ]}
            
            slotProps={{
                legend: {
                  direction: 'vertical',
                  position: { 
                    vertical: 'bottom',
                    horizontal: 'middle',
                  }
                }
            }}
            sx={{
                [`& .${pieArcLabelClasses.root}`]: {
                  fill: 'white',
                  fontSize: 14,
                },
              }}
            width={400}
            height={400}
            padding={0}
            margin={{
                top: 10,
                right: 10,
                bottom: 10,
                left: 10,
            }}
            
          
        />
    );
    }
};

export default BudgetGraph;