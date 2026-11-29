import { DatePicker, Select } from 'antd'
import Loading from '../../Components/Loading/Loading'
import React, { useState } from 'react'
import { CiSearch } from 'react-icons/ci';
import { FaArrowLeft } from 'react-icons/fa';
import { MdOutlineFileDownload } from 'react-icons/md';
import { Link } from 'react-router-dom';
import ActivityLogTable from '../../Components/ActivityLogTable/ActivityLogTable';
import { useGetAllActivityQuery, useGetAllAdminQuery } from '../../redux/api/activeityLogApi';
import { CSVLink } from 'react-csv';
const ActivityLog = () => {
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [email, setAdminName] = useState('')
    const [date, setDate] = useState('')
    const [type, setActionType] = useState('')
    const [status, setStatus] = useState('')
    const { data: getActivityLog, isLoading } = useGetAllActivityQuery({ page, searchTerm, email, date, type, status })
    // All admins for the "Select Admin" filter (list is under data.data)
    const { data: getAllAdmin } = useGetAllAdminQuery({ page: 1, limit: 100 })


    const selectAdmin = getAllAdmin?.data?.data?.map((admin, i) => {
        return (
            { value: admin?.email, label: admin?.name }
        )
    })


    // CSV Downloader function
    const headers = [
        { label: 'Timestamp', key: 'timestamp' },
        { label: 'Id', key: 'id' },
        { label: 'Admin Name', key: 'name' },
        { label: 'Email', key: 'email' },
        { label: 'Action Type', key: 'actionType' },
        { label: 'Result', key: 'result' },

    ]


    const dataSource = getActivityLog?.data?.data?.map((activity, i) => {
        return (
            {
                key: i + 1,
                id: activity?._id,
                // Show the day as well as the time (the API stores them separately)
                timestamp: [activity?.date, activity?.time].filter(Boolean).join(' '),
                ids: activity?.id,
                admin: { name: activity?.admin?.name, avatar: activity?.admin?.profile_image },
                name: activity?.admin?.name,
                actionType: activity?.types,
                actionDescription: activity?.description,
                result: activity?.status,
                email: activity?.email
            }
        )
    })

    /** item category and status search functionality */
    // Every filter resets to page 1; clearing a select (allowClear) passes undefined
    const handleChange = (value) => {
        setAdminName(value || '')
        setPage(1)

    }
    // Filter data by date function
    const handleDateChange = (date, dateString) => {
        setDate(dateString || '');
        setPage(1)
    }

    // Filter data by action functionality
    const handleAction = (value) => {
        setActionType(value || '')
        setPage(1)
    }

    // Filter result 
    const handleResult = (value) => {
        setStatus(value || '')
        setPage(1)
    }


    return (
        <div className='bg-white p-4 rounded-md'>
            <div className="flex justify-between item-center pb-5 ">
                <div className="flex items-center gap-2">
                    <Link to={-1}><FaArrowLeft size={18} className='text-[var(--primary-color)] ' /></Link>
                    <span className='font-semibold text-[20px]'>Activity Log</span></div>
                <div>
                    <div className="relative">
                        <input
                            type="text"
                            onChange={(e) => { setSearchTerm(e.target.value); setPage(1) }}
                            placeholder="Search here..."
                            className="w-full pl-10 pr-4 py-1 rounded-md border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-1 "
                        />
                        <span className="absolute left-3 top-2.5 text-gray-400">

                            <CiSearch />
                        </span>
                    </div>
                </div>
            </div>
            <div className='flex justify-between items-end flex-wrap gap-4'>
                <div className='flex gap-5 flex-wrap'>
                    <div>
                        <p className='mb-2'>Date</p>
                        <DatePicker onChange={handleDateChange} />

                    </div>
                    <div>
                        <p className='mb-2'>Admin Name</p>
                        <Select
                            placeholder="Select Admin"
                            allowClear
                            style={{ width: 200 }}
                            onChange={handleChange}
                            options={selectAdmin}
                        />
                    </div>
                    <div>
                        <p className='mb-2'>Action Type</p>
                        <Select
                            placeholder="Select Action"
                            allowClear
                            style={{ width: 200 }}
                            onChange={handleAction}
                            options={[
                                { value: 'Create', label: 'Create' },
                                { value: 'Update', label: 'Update' },
                                { value: 'Refund', label: 'Refund' },
                                { value: 'Withdraw', label: 'Withdraw' },
                                { value: 'Delete', label: 'Delete' },
                                { value: 'Failed', label: 'Failed' },
                            ]}
                        />
                    </div>
                    <div>
                        <p className='mb-2'>Result</p>
                        <Select
                            placeholder="Select result"
                            allowClear
                            style={{ width: 200 }}
                            onChange={handleResult}
                            options={[
                                { value: 'Success', label: 'Success' },
                                { value: 'Error', label: 'Error' },
                                { value: 'Warning', label: 'Warning' },
                            ]}
                        />
                    </div>
                </div>
                <div>
                   {
                    getActivityLog?.data?.data?.length > 0 &&  <CSVLink data={dataSource}
                    headers={headers}
                    filename="data.csv"
                    target="_blank" className='flex items-center gap-2 bg-black rounded-full text-white px-4 py-2'><MdOutlineFileDownload />Download CSV</CSVLink>
                   }
                </div>
            </div>
            <div>
                {isLoading ? <Loading type="table" /> : <ActivityLogTable dataSource={dataSource} setPage={setPage} metaData={getActivityLog?.data?.meta} />}
            </div>
        </div>
    )
}

export default ActivityLog