import './BudgetGraph.css';
import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';

const BudgetGraph = ({ rows }) => {
    if (!rows || rows.length === 0) {
        return <div>No data available</div>;
    } else {
        let pieData = rows.map(item => ({
            id: item.id,
            value: item.price,
            label: item.expense,
        }));
        return (
            <PieChart
                series={[{ data: pieData,},]}
                width={400}
                height={300}
            />
        );
    }
};

export default BudgetGraph;