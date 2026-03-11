import React from 'react';

const WidgetCard = ({ children, className = '' }) => {
    return (
        <div className={`bg-ctp-surface0 border border-ctp-crust rounded-[1rem] p-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}>
            {children}
        </div>
    );
};

export default WidgetCard;
