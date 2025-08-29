import React from 'react'
const StatCard = ({ label, count }) => {
	let colorClass = "text-gray-800";
	if (count > 1000) colorClass = "text-red-600";
	else if (count > 500) colorClass = "text-orange-500";

	return (
		<div className="bg-white shadow-md rounded-lg px-4 py-8 text-center w-full">
			<h3 className="text-xl font-medium text-gray-500">{label}</h3>
			<p className={`text-4xl font-bold mt-2 ${colorClass}`}>{count}</p>
		</div>
	)
}

export default StatCard