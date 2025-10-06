import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '../types';
import { useSettings } from '../contexts/SettingsContext';

interface PieChartCardProps {
  title: string;
  data: ChartDataPoint[];
  colors: string[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-primary p-2 border border-border-primary rounded-md shadow-lg">
        <p className="text-text-primary">{`${payload[0].name} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const PieChartCard: React.FC<PieChartCardProps> = ({ title, data, colors }) => {
  const { settings } = useSettings();
  const animationClass = settings.animationsEnabled ? 'animate-slide-in-up' : '';
  
  if (!data || data.length === 0) {
    return (
        <div className="bg-bg-secondary p-6 rounded-lg shadow-sm border border-border-primary flex flex-col items-center justify-center min-h-[400px]">
            <h3 className="text-xl font-bold text-text-primary mb-4 text-center">{title}</h3>
            <p className="text-text-secondary text-center px-4">
              {'No data available for this chart.'}
            </p>
        </div>
    );
  }
  
  return (
    <div className={`bg-bg-secondary p-6 rounded-lg shadow-sm border border-border-primary ${animationClass}`}>
      <h3 className="text-xl font-bold text-text-primary mb-4 text-center">{title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: 'rgb(var(--text-secondary))' }}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChartCard;
