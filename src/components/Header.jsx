import React from 'react'

const Header = () => {
	return (
		 <header className="bg-white shadow-md p-4 mb-6 rounded-md flex justify-between items-center">
				<h1 className="text-xl font-serif underline font-bold tracking-wider" style={{color:'#734b6d'}}>Uni Analytics</h1>
				<div>
					<button className=" text-white px-4 py-1 rounded font-semibold" style={{backgroundColor:'#F15F79'}}>
						Logout
					</button>
				</div>
		</header>
	)
}

export default Header