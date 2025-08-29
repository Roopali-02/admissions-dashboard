import React from 'react'
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend ,Rectangle } from "recharts";
const BarChart = ({ data }) => {
	return (
		  <div className="overflow-x-auto">
				<div className="min-w-[600px]">
				<ReBarChart
					width={600}
					height={300}
					data={data}
					margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
				>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey="program" />
					<YAxis />
					<Tooltip />
					<Legend />
					<Bar dataKey="count" fill="#3B82F6" activeBar={<Rectangle fill="#EDDE5D" stroke="blue" />}  />
				</ReBarChart>
			</div>
		</div>
	);
}

export default BarChart