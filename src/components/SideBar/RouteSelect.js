import React from 'react'
import { Home, ChartBar, Tag, Users, ClipboardCheck, Clock, BadgeCheck, Gift, IdCard, PercentIcon, Truck, Settings2, FileText, UserPlus, RotateCcw, Settings } from 'lucide-react'
import Route from './Route'
import { useState } from 'react';

function RouteSelect() {
    const [dashboardOpen, setDashboardOpen] = useState(false);
    const [accountsOpen, setAccountsOpen] = useState(false);
    const [showAll, setShowAll] = useState(false);

    return (
        <div className='space-y-2 py-2'>
            <Route Icon={Home} title="Home" selected={true} />
            <div>
                <Route
                    Icon={ChartBar}
                    title="Dashboard"
                    selected={false}
                    onClick={() => setDashboardOpen((open) => !open)}
                    chevron={dashboardOpen ? 'up' : 'down'}
                />
                {dashboardOpen && (
                    <div className='pl-8 space-y-1'>
                        <Route title="Order Dashboard" selected={false} hideChevron={true} />
                        <Route title="User Dashboard" selected={false} hideChevron={true} />
                    </div>
                )}
            </div>
            <Route Icon={Tag} title="Product Management" selected={false} />
            <Route Icon={Users} title="Supplier Management" selected={false} />

            {(showAll || window.innerWidth >= 768) && (
                <div>
                    <Route Icon={ClipboardCheck} title="Create Order" selected={false} />
                    <Route Icon={Clock} title="Order History" selected={false} />
                    <Route Icon={BadgeCheck} title="Discount" selected={false} />
                    <Route Icon={Gift} title="Loyalty" selected={false} />
                    <Route Icon={Users} title="Customer Management" selected={false} />
                    <div>
                        <Route
                            Icon={Users}
                            title="Accounts"
                            selected={false}
                            onClick={() => setAccountsOpen((open) => !open)}
                            chevron={accountsOpen ? 'up' : 'down'}
                        />
                        {accountsOpen && (
                            <div className='pl-8 space-y-1'>
                                <Route title="Finance" selected={false} hideChevron={true} />
                                <Route title="Salary Payment" selected={false} hideChevron={true} />
                            </div>
                        )}
                    </div>
                    <Route Icon={IdCard} title="Sale Agent Management" selected={false} />
                    <Route Icon={PercentIcon} title="Tax" selected={false} />
                    <Route Icon={Truck} title="Delivery Rate Card Setup" selected={false} />
                    <Route Icon={Settings2} title="Webshop Configuration" selected={false} />
                    <Route Icon={FileText} title="Accounting" selected={false} />
                    <Route Icon={UserPlus} title="Administration" selected={false} />
                    <Route Icon={RotateCcw} title="Returns And Refund" selected={false} />
                    <Route Icon={UserPlus} title="Value Chain" selected={false} />
                    <Route Icon={Settings} title="Setings" selected={false} />
                </div>
            )}

            <div className='text-center mt-4 block md:hidden'>
                <button
                    onClick={() => setShowAll(!showAll)}
                    className='text-blue-300 underline hover:text-blue-200 transition-all duration-200'
                >
                    {showAll ? 'Show Less' : 'Show More'}
                </button>
            </div>
    </div>
  )
}

export default RouteSelect

