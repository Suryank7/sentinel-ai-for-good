import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardCharts = ({ inventory }) => {
  // Aggregate data for chart
  const data = inventory.slice(0, 10).map(item => ({
    name: item.item.name + ' (' + item.region.name.split(' ')[0] + ')',
    Stock: item.current_stock,
    Consumption: item.daily_consumption
  }));

  return (
    <div className="bg-sentinel-card p-6 rounded-2xl border border-gray-700 shadow-xl h-[400px]">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">Inventory Trends</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9ca3af" tick={{fontSize: 12}} angle={-45} textAnchor="end" height={80}/>
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #4b5563' }}
            itemStyle={{ color: '#e5e7eb' }}
          />
          <Legend />
          <Bar dataKey="Stock" fill="#38bdf8" />
          <Bar dataKey="Consumption" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardCharts;
