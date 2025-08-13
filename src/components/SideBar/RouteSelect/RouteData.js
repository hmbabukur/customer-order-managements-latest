import {
  Home, ChartBar, Tag, Users, ClipboardCheck, Clock, BadgeCheck, Gift,
  IdCard, PercentIcon, Truck, Settings2, FileText, UserPlus, RotateCcw, Settings
} from 'lucide-react';
import Route from './Route';

export function getMainRoutes(dashboardOpen, setDashboardOpen){ 
    return [
  { icon: Home, title: "Home", selected: true },
  {
    icon: ChartBar,
    title: "Dashboard",
    collapsible: true,
    state: dashboardOpen,
    setState: setDashboardOpen,
    subRoutes: [
      { title: "Order Dashboard" },
      { title: "User Dashboard" }
    ]
  },
  { icon: Tag, title: "Product Management" },
  { icon: Users, title: "Supplier Management" },
];
}

export function getExtraRoutes(accountsOpen, setAccountsOpen){ 
    return [
  { icon: ClipboardCheck, title: "Create Order" },
  { icon: Clock, title: "Order History" },
  { icon: BadgeCheck, title: "Discount" },
  { icon: Gift, title: "Loyalty" },
  { icon: Users, title: "Customer Management" },
  {
    icon: Users,
    title: "Accounts",
    collapsible: true,
    state: accountsOpen,
    setState: setAccountsOpen,
    subRoutes: [
      { title: "Finance" },
      { title: "Salary Payment" },
    ]
  },
  { icon: IdCard, title: "Sale Agent Management" },
  { icon: PercentIcon, title: "Tax" },
  { icon: Truck, title: "Delivery Rate Card Setup" },
  { icon: Settings2, title: "Webshop Configuration" },
  { icon: FileText, title: "Accounting" },
  { icon: UserPlus, title: "Administration" },
  { icon: RotateCcw, title: "Returns And Refund" },
  { icon: UserPlus, title: "Value Chain" },
  { icon: Settings, title: "Settings" }
];
}

export function renderRoute({ icon, title, selected, collapsible, state, setState, subRoutes }){ 
    return (
  <div key={title}>
    <Route
      Icon={icon}
      title={title}
      selected={!!selected}
      onClick={collapsible ? () => setState(!state) : undefined}
      chevron={collapsible ? (state ? 'up' : 'down') : undefined}
    />
    {collapsible && state && subRoutes && (
      <div className="pl-8 space-y-1">
        {subRoutes.map((sub) => (
          <Route key={sub.title} title={sub.title} hideChevron={true} />
        ))}
      </div>
    )}
  </div>
);
}