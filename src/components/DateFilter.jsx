import React,{useState} from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const DateFilter = ({ onFilter,filterError }) => {
	const [fromDate, setFromDate] = useState(null);
	const [toDate, setToDate] = useState(null);

	const handleFilter = () => onFilter(fromDate, toDate);

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-3 my-4">
			<DatePicker 
			  selected={fromDate} 
				onChange={(date) => setFromDate(date)} 
				placeholderText="From" 
				className="border px-2 py-1 rounded w-full" 
				showYearDropdown
				showMonthDropdown 
				useShortMonthInDropdown
				dropdownMode="select"
			/>
			<DatePicker 
			  selected={toDate} 
				onChange={(date) => setToDate(date)} 
				placeholderText="To" className="border px-2 py-1 rounded w-full"        
				showYearDropdown
				showMonthDropdown 
				useShortMonthInDropdown
				dropdownMode="select"
			/>
			<button 
			  onClick={handleFilter} 
				className="bg-blue-500 text-lg font-medium text-white px-3 py-1 rounded hover:bg-blue-600 w-full col-span-1 sm:col-span-2 cursor-pointer">
				Filter
				</button>
				  {filterError && (
        		<div className="col-span-1 sm:col-span-2 text-red-600 text-sm mt-2">
              {filterError}
           </div>
          )}
		</div>
	)
}

export default DateFilter