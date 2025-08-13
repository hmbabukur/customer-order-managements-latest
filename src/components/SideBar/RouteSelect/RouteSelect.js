import React, { useEffect, useState } from 'react';
import { getMainRoutes, getExtraRoutes, renderRoute } from './RouteData';

function RouteSelect() {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [accountsOpen, setAccountsOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [showAll, setShowAll] = useState(false);

  const mainRoutes = getMainRoutes(dashboardOpen, setDashboardOpen);
  const extraRoutes = getExtraRoutes(accountsOpen, setAccountsOpen);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="space-y-2 py-2">
      {mainRoutes.map(renderRoute)}

      {(showAll || windowWidth >= 768) && extraRoutes.map(renderRoute)}

      <div className="text-center mt-4 block md:hidden">
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-blue-300 underline hover:text-blue-200 transition-all duration-200"
        >
          {showAll ? 'Show Less' : 'Show More'}
        </button>
      </div>
    </div>
  );
}

export default RouteSelect;
