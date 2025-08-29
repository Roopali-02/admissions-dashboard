import React from 'react'
import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
const LineChart = ({data}) => {

	return (
		 <div className="overflow-x-auto">
			<div className="min-w-[600px]">
				<ReLineChart width={600} height={300} data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey="date" angle={-50} textAnchor="end" height={60}/>
					<YAxis />
					<Tooltip />
					<Legend />
					<Line type="monotone" dataKey="count" stroke="#38b2ac" strokeWidth={2} activeDot={{ r: 8 }} />
			  </ReLineChart>
		 </div>
	</div>

	)
}

export default LineChart