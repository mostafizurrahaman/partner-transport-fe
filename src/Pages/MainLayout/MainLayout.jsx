import React from 'react'
import Sidebar from '../../Components/Shared/Sidebar'
import Header from '../../Components/Shared/Header'
import { Outlet, useLocation } from 'react-router-dom'

const MainLayout = () => {
    const { pathname } = useLocation()

    return (
        <div className="flex gap-0 bg-[var(--bg-app)]">
            {/* Sidebar (fixed width, never shrinks) */}
            <aside className="w-[272px] shrink-0 bg-[var(--primary-color)] h-screen overflow-y-auto border-r border-white/5">
                <Sidebar />
            </aside>

            {/* Right side */}
            <div className="w-full min-w-0 h-screen flex flex-col">
                <Header />
                <main className="flex-1 overflow-y-auto px-7 py-6 bg-[var(--bg-app)] content-scroll">
                    {/* key = pathname so every page plays the enter animation */}
                    <div key={pathname} className="page-enter">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}

export default MainLayout
