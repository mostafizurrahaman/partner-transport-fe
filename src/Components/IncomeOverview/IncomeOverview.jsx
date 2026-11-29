
import { Select } from 'antd';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useIncomeOverViewQuery } from '../../redux/api/dashboardHomeApi';
import { useState } from 'react';
import { CURRENT_YEAR, getYearOptions } from '../../utils/yearOptions';

const IncomeOverview = () => {
    const [year, setYear] = useState(CURRENT_YEAR)
    const { data: incomeOverview } = useIncomeOverViewQuery(year)
    const items = getYearOptions();
    

    const formattedIncomeOverview = incomeOverview?.data?.data?.map(month => {
        return (
            {
                name: month?.month,
                uv: month?.totalIncome,
            }
        )
    })


    const handleChange = (value) => {
        setYear(value)
    };
    return (
        <>
            <div className='flex justify-between items-start mb-4'>
                <div>
                    <p className='text-lg font-semibold text-[var(--text)]'>Income Overview</p>
                    <p className='text-sm text-[var(--text-muted)]'>Platform income per month (USD)</p>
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
                    <AreaChart
                        width={400}
                        height={400}
                        data={formattedIncomeOverview}
                        margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.28} />
                                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke="#EEF2F6" />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                        <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 12 }} width={56} />
                        <Tooltip
                            cursor={{ stroke: '#CBD5E1', strokeDasharray: '4 4' }}
                            formatter={(v) => [`$${Number(v || 0).toLocaleString()}`, 'Income']}
                            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', boxShadow: '0 8px 24px rgba(15,23,42,.08)' }}
                        />
                        <Area type="monotone" dataKey="uv" stroke="#2563EB" strokeWidth={2.5} fill="url(#incomeFill)" animationDuration={900} activeDot={{ r: 5 }} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </>
    )
}

export default IncomeOverview