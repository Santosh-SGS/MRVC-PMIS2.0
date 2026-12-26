import React from 'react';
import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-gray-500">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {index > 0 && <ChevronRight size={13} className="text-gray-400" aria-hidden="true" />}
            {item.to && !last ? (
              <Link to={item.to} className="font-semibold text-[#084192] hover:text-blue-700">
                {item.label}
              </Link>
            ) : (
              <span className={last ? 'font-semibold text-gray-700' : ''}>{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
