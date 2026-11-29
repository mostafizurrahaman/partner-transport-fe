import { Select } from 'antd';
import React, { PureComponent, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { usePartnerGrowthOverviewQuery } from '../../redux/api/dashboardHomeApi';
import { CURRENT_YEAR, getYearOptions } from '../../utils/yearOptions';

const DailyOverViewChart = () => {
    const [year, setYear] = useState(CURRENT_YEAR)
    const {data :  getUserGrowth} = usePartnerGrowthOverviewQuery(year)
    const data = getUserGrowth?.data?.data?.map(mon=>{
        return (
                {
                    name: mon?.month,
                    uv: mon?.count,
                }
        )
    })

    const handleChange = (value) => {
        setYear(value)
    };
    const items = getYearOptions();
    return (
        <>
            <div className='flex justify-between items-start mb-4'>
                <div>
                    <p className='text-lg font-semibold text-[var(--text)]'>User & Partner Growth</p>
                    <p className='text-sm text-[var(--text-muted)]'>New sign-ups per month</p>
                    {/* <div className='flex items-center gap-5 my-2'>
                        <div>
                            <p>Yearly Growth</p>
                            <p className='font-medium'>78.18%</p>
                        </div>
                        <div>
                            <p>Monthly</p>
                            <p className='font-medium'>82.00%</p>
                        </div>
                        <div>
                            <p>Daily</p>
                            <p className='font-medium'>89.80%</p>
                        </div>
                    </div> */}
                </div>
                <Select
                    value={year}
                    style={{ width: 120 }}
                    onChange={handleChange}
                    options={items}
                />
            </div>
            <div className='w-full h-[340px]'>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        width={300}
                        height={500}
                        data={data}
                        margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid vertical={false} stroke="#EEF2F6" />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                        <YAxis tickLine={false} axisLine={false} allowDecimals={false} tick={{ fill: '#64748B', fontSize: 12 }} width={32} />
                        <Tooltip
                            cursor={{ fill: '#F1F5F9' }}
                            formatter={(v) => [v, 'Sign-ups']}
                            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', boxShadow: '0 8px 24px rgba(15,23,42,.08)' }}
                        />
                        <Bar dataKey="uv" stackId="a" fill="#2563EB" barSize={22} radius={[8, 8, 0, 0]} animationDuration={900} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </>
    )
}

export default DailyOverViewChart