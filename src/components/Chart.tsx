import React, { useState, useEffect } from 'react';
import { Chart } from 'primereact/chart';
import { ChartData } from 'chart.js';

export default function LineDemo({ labels, graphData }: { labels: string[]; graphData: number[] }) {
    const [chartData, setChartData] = useState<ChartData<'line'> | null>(null);
    const [chartOptions, setChartOptions] = useState<any>(null);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const data: ChartData<'line'> = {
            labels: labels,
            datasets: [
                {
                    label: 'First Dataset',
                    data: graphData,
                    fill: false,
                    borderColor: documentStyle.getPropertyValue('--blue-500'),
                    borderWidth: 1.5,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 0
                }
            ]
        };
        const options = {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    display: false,
                    grid: {
                        display: false
                    }
                },
                y: {
                    display: false,
                    grid: {
                        display: false
                    }
                }
            }
        };

        setChartData(data);
        setChartOptions(options);
    }, [labels, graphData]);

    return (
        <div>
            {chartData && chartOptions && (
                <Chart
                    type="line"
                    data={chartData}
                    options={chartOptions}
                    width="100%"
                    height="100%"
                />
            )}
        </div>
    );
}
