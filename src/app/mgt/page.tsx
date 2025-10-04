import SmartDropButton from "../components/smart-drop-button";

export default function Dashboard(){
    return (
        <>
            <h1 className="text-[18px] mb-2">Admin Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex justify-between bg-green-200 text-green-600 p-4 rounded-md shadow-2xs border-green-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[14px] mb-2">Total Events</h4>
                        <h1 className="text-[18px]">24</h1>
                    </div>
                    <div className="bg-red-500">
                        <i>icon</i>
                    </div>
                </div>

                <div className="flex justify-between bg-blue-200 text-blue-600 p-4 rounded-md shadow-2xs border-blue-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[14px] mb-2">Events Booked</h4>
                        <h1 className="text-[18px]">14</h1>
                    </div>
                    <div className="bg-red-500">
                        <i>icon</i>
                    </div>
                </div>

                <div className="flex justify-between bg-yellow-200 text-yellow-600 p-4 rounded-md shadow-2xs border-yellow-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[14px] mb-2">Bookings</h4>
                        <h1 className="text-[18px]">47</h1>
                    </div>
                    <div className="bg-red-500">
                        <i>icon</i>
                    </div>
                </div>

                <div className="flex justify-between bg-blue-200 text-blue-600 p-4 rounded-md shadow-2xs border-blue-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[14px] mb-2">Users</h4>
                        <h1 className="text-[18px]">56</h1>
                    </div>
                    <div className="bg-red-500 p-2 w-[40px] rounded-full">
                        <i>icon</i>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow-[5] border-gray-400 p-4 rounded-[10px]">
                <h1 className="text-[14px] mb-2 font-bold">Recent Events</h1>
                <div className="text-[14px] bg-white border-gray-200 py-1">
                    <div className="relative">
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-2">
                                <span>Entries</span>
                                <select className="w-[80px] p-1 border border-gray-300 rounded-[5px]">
                                    <option>5</option>
                                    <option>10</option>
                                    <option>15</option>
                                    <option>20</option>
                                </select>
                            </div>

                            <div className="">

                            </div>
                        </div>
                        <table className="w-full rounded-b-[10px]">
                            <thead>
                                <tr className="border-b border-gray-400">
                                    <th className="p-2 text-center">
                                        <input type='checkbox' />
                                    </th>
                                    <th className="p-2 text-center">
                                        Name
                                    </th>
                                    <th className="p-2 text-center">
                                        Date
                                    </th>
                                    <th className="p-2 text-center">
                                        No. Tickets
                                    </th>
                                    <th className="p-2 text-center">
                                        Bookings
                                    </th>
                                    <th className="p-2 text-center">
                                        Organizer
                                    </th>
                                    <th className="p-2 text-center">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="overflow-hidden rounded-b-[10px]">
                                <tr className="hover:bg-gray-100 border-b border-gray-200 rounded-[10px]">
                                    <td className="p-2 text-center">
                                        <input type='checkbox' />
                                    </td>
                                    <td className="p-2 text-center">
                                        Techtober
                                    </td>
                                    <td className="p-2 text-center">
                                        15th October, 2025
                                    </td>
                                    <td className="p-2 text-center">
                                        245,000
                                    </td>
                                    <td className="p-2 text-center">
                                        195,965
                                    </td>
                                    <td className="p-2 text-center">
                                        XeroBug
                                    </td>
                                    <td className="p-2 text-center">
                                        <SmartDropButton 
                                            defaultValue="Active"
                                            colorScheme={['bg-red-300', 'bg-green-300']}
                                            options={["Inactive", "Active"]} />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>

    );
}