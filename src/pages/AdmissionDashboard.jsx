import React,{useState,useEffect,useMemo } from 'react'
import {getAdmissionsAnalytics} from '../api/analytics';
import StatCard  from '../components/StatCard';
import BarChart from '../components/BarChart';
import LineChart from '../components/LineChart';
import DateFilter from '../components/DateFilter';
const AdmissionDashboard = () => {
	const [data,setData] = useState(null);
	const [loading,setLoading] = useState(true);
	const [error,setError] = useState(null);
	const [filterError, setFilterError] = useState("");
	const [filterDates, setFilterDates] = useState({ from: null, to: null });


	const fetchData = async () => {
		try {
			const res = await getAdmissionsAnalytics();
			setData(res.data);
		} catch (err) {
			setError(err.message);
		}finally{
			 setLoading(false);
		}
	};
	
	useEffect(() => {
		fetchData();
	}, []);

	const handleDateFilter = (from, to) => {
    if (!data) return;
    if (!from && !to) {
      setFilterError('Please select dates to filter');
      setTimeout(() => setFilterError(''), 2000);
      return;
    }
    setFilterError('');
    setFilterDates({ from, to });
  };

  const filteredTrends = useMemo(() => {
    if (!data) return [];
    const { from, to } = filterDates;
    return data.applicationTrends.filter(item => {
      const itemDate = new Date(item.date);
      return (!from || itemDate >= from) && (!to || itemDate <= to);
    });
  }, [data, filterDates]);

	return (
		<div className='w-full'>
			{
				loading?
				(<div className="flex flex-col justify-center items-center w-full min-h-screen">
					<div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
					<div className="text-base font-medium">Loading...</div>
				</div>)
				:
				error?
				(<div className="p-4 bg-red-100 text-red-800 rounded-lg h-[300px] flex justify-center items-center font-medium tracking-wide text-lg">
				  {error}
		    </div>)
				:
				(<div>
					<div className='flex justify-between my-4'>
						<h2 className="text-3xl font-bold ">Dashboard</h2>
						<div className="flex justify-end mb-4">
						<button
						onClick={fetchData}
						disabled={loading}
						className={`cursor-pointer font-medium px-4 py-1 rounded ${loading ? "bg-gray-400" : "bg-gray-300 hover:bg-gray-300"}`}
						>
						Refresh
						</button>
						</div>
					</div>
					
					{/* Stats Cards */}
					<div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
						<StatCard label="Total Applicants" count={data.totalApplicants} />
						<StatCard label="Verified Applicants" count={data.verifiedApplicants} />
						<StatCard label="Rejected Applicants" count={data.rejectedApplicants} />
					</div>

					{/* Charts */ }
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 mt-6 w-full">
				    <div className="bg-white p-4 rounded shadow-md overflow-x-auto">
					    <h3 className="text-lg font-semibold mb-2">Applications per Program</h3>
						  <BarChart data={data.applicationsPerProgram} />
				    </div>
				    <div className="bg-white p-4 rounded shadow-md">
					    <h3 className="text-lg font-semibold mb-2">Application Trends</h3>
						  <DateFilter onFilter={handleDateFilter} filterError={filterError}/>
							{filteredTrends.length === 0 ? (
									<div className="p-4 text-gray-600 font-semibold text-lg flex justify-center items-center md:mt-16 lg:mt-16">No data for selected range</div>
								) : (
									<LineChart data={filteredTrends} />
								)}
						</div>
			    </div>

				</div>
				)}
		</div>
	)
}

export default AdmissionDashboard