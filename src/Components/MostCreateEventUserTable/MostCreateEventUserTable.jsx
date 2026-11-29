import { Table } from 'antd'
import React from 'react'
import { DEFAULT_AVATAR } from '../../redux/api/baseApi';

const MostCreateEventUserTable = ({dataSource, pagination}) => {
    const columns = [
        {
            title: "SL no.",
            dataIndex: "slNo",
            key: "slNo",
            width: "10%",
        },
        {
            title: "User Name",
            dataIndex: "user",
            key: "user",
            width: "30%",
            render: (user) => (
                <div style={{ display: "flex", alignItems: "center" }}>
                    <img src={user.avatar || DEFAULT_AVATAR} className="h-9 w-9 rounded-full object-cover shrink-0" style={{ marginRight: 10 }} alt="" />
                    {user.name}
                </div>
            ),
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            width: "40%",
        },
        {
            title: "Events Created",
            dataIndex: "eventsCreated",
            key: "eventsCreated",
            width: "20%",
            align: "center",
        },
    ];
    return (
        <div style={{ padding: "20px" }}>
            <Table
                dataSource={dataSource}
                columns={columns}
                pagination={pagination}
                bordered={false}
            />
        </div>
    )
}

export default MostCreateEventUserTable