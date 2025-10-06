import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useSettings } from '../contexts/SettingsContext';

interface LineChartCardProps {
  title: string;
  data: { hour: string; count: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-primary p-2 border border-border-primary rounded-md shadow-lg">
        <p className="text-text-primary">{`Time: ${label}`}</p>
        <p className="text-text-secondary">{`Check-ins: ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};


const LineChartCard: React.FC<LineChartCardProps> = ({ title, data }) => {
  const { settings } = useSettings();
  const animationClass = settings.animationsEnabled ? 'animate-slide-in-up' : '';

  const hasData = data && data.some(d => d.count > 0);

  if (!hasData) {
    return (
        <div className="bg-bg-secondary p-6 rounded-lg shadow-sm border border-border-primary flex flex-col items-center justify-center min-h-[400px]">
            <h3 className="text-xl font-bold text-text-primary mb-4 text-center">{title}</h3>
            <p className="text-text-secondary text-center px-4">
              {'No check-in data available to display.'}
            </p>
        </div>
    );
  }

  return (
    <div className={`bg-bg-secondary p-6 rounded-lg shadow-sm border border-border-primary ${animationClass}`}>
      <h3 className="text-xl font-bold text-text-primary mb-4 text-center">{title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart 
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-primary))" />
            <XAxis dataKey="hour" tick={{ fill: 'rgb(var(--text-secondary))' }} />
            <YAxis allowDecimals={false} tick={{ fill: 'rgb(var(--text-secondary))' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: 'rgb(var(--text-secondary))' }} />
            <Line type="monotone" dataKey="count" name="Check-ins" stroke="rgb(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} dot={{r: 1}} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineChartCard;
