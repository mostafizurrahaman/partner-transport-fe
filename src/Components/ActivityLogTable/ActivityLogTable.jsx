import { Button, Pagination, Table, Tag } from 'antd'
import React, { useState } from 'react'
import { IoEyeOutline } from 'react-icons/io5';
import ActivityLogModal from '../ActivityLogModal/ActivityLogModal';
import { DEFAULT_AVATAR } from '../../redux/api/baseApi';
import StatusBadge from '../Shared/StatusBadge';
const ActivityLogTable = ({ dataSource, setPage, metaData }) => {
    const [openModal, setOpenModal] = useState(false)
    const [singleActivity, setSingleActivity] = useState();
    const columns = [
        {
            title: "Timestamp",
            dataIndex: "timestamp",
            key: "timestamp",
            width: "14%",
            render: (t) => <span className="whitespace-nowrap text-gray-700">{t}</span>,
        },
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            width: "15%",
        },
        {
            title: "Admin Name",
            dataIndex: "admin",
            key: "admin",
            width: "20%",
            render: (admin) => (
                <div style={{ display: "flex", alignItems: "center" }}>
                    <img src={admin.avatar || DEFAULT_AVATAR} className="h-9 w-9 rounded-full object-cover shrink-0" style={{ marginRight: 10 }} alt="" />
                    <span className="whitespace-nowrap">{admin.name}</span>
                </div>
            ),
        },
        {
            title : 'Email',
            dataIndex: 'email',
            key :  'email'
        },
        {
            title: "Action Type",
            dataIndex: "actionType",
            key: "actionType",
            width: "15%",
        },
        {
            title: "Action Description",
            dataIndex: "actionDescription",
            key: "actionDescription",
            width: "25%",
        },
        {
            title: "Result",
            dataIndex: "result",
            key: "result",
            width: "10%",
            render: (result) => <StatusBadge status={result} />,
        },
        {
            title: "Details",
            key: "details",
            width: "10%",
            render: (_, record) => (
                <Button
                    onClick={() => handleOpenModal(record)}
                    type="primary"
                    icon={<IoEyeOutline size={20} />}
                    style={{ backgroundColor: "#007BFF", border: "none" }}
                />
            ),
        },
    ];

    const handleOpenModal = (record) => {
        setOpenModal(true)
        setSingleActivity(record)
    }

    return (
        <div style={{ padding: "20px" }}>
            <div>
                <Table
                    dataSource={dataSource}
                    columns={columns}
                    pagination={false}
                    bordered={false}
                    scroll={{ x: 'max-content' }}
                />
                <div className='flex justify-center mt-2'>
                    <Pagination
                        onChange={(page) => setPage(page)}
                        current={metaData?.page || 1}
                        pageSize={metaData?.limit}
                        total={metaData?.total}
                        showSizeChanger={false}
                    />
                </div>
            </div>
            
            <ActivityLogModal openModal={openModal} setOpenModal={setOpenModal} singleActivity={singleActivity} />
        </div>
    )
}

export default ActivityLogTable