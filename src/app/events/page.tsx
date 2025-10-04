export default function EventList(){
    return (
        <>
            <h1 className="text-[24px] mb-2">Events Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex justify-between bg-green-200 text-green-500 p-4 rounded-md shadow-2xs border-green-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[18px] mb-2">Total Events</h4>
                        <h1 className="text-[24px]">24</h1>
                    </div>
                    <div className="bg-red-500">
                        <i>icon</i>
                    </div>
                </div>

                <div className="flex justify-between bg-blue-200 text-blue-500 p-4 rounded-md shadow-2xs border-blue-500 border-1 hover:scale-[1.02]">
                    <div>
                        <h4 className="text-[18px] mb-2">Events Booked</h4>
                        <h1 className="text-[24px]">24</h1>
                    </div>
                    <div className="bg-red-500">
                        <i>icon</i>
                    </div>
                </div>


                <div className="bg-blue-300 p-4">Box 2</div>
                <div className="bg-yellow-300 p-4">Box 3</div>
            </div>

            <div className="bg-white shadow-[5] border-gray-400 p-4 rounded-[10px]">
                <h1 className="text-[24px] mb-2">Events</h1>
                <div className="overflow-x-auto bg-white border-gray-200 py-1">
                    <div className="">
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
                        <table className="w-full border border-gray-300 rounded-[10px]">
                            <thead>
                                <tr>
                                    <th>
                                        <input type='checkbox' />
                                    </th>
                                    <th>
                                        Name
                                    </th>
                                    <th>
                                        No. Tickets
                                    </th>
                                    <th>
                                        Bookings
                                    </th>
                                    <th>
                                        Organizer
                                    </th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>
            </div>
        </>

    );
}