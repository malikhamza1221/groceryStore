import React from "react";


function Icon() {
return (
<svg className="w-5 h-5 inline-block mr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 2l2.5 7H21l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h6.5L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
);
}


export default function ProductCard({ p, onAdd }) {
return (
<div className="bg-white rounded-md shadow-sm overflow-hidden flex flex-col">
<div className="h-40 flex items-center justify-center bg-gray-50">
<svg width="120" height="80" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
<rect width="120" height="80" fill="#f8fafc" rx="6" />
<text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="#9ca3af" fontSize="12">{p.imageText}</text>
</svg>
</div>
<div className="p-3 flex-1 flex flex-col">
<div className="flex items-start justify-between">
<div>
<h4 className="text-sm font-medium">{p.name}</h4>
<p className="text-xs text-gray-500">{p.weight} • {p.brand}</p>
</div>
<div className="text-right">
<div className="text-sm font-semibold">£{p.price}</div>
<div className="text-xs text-gray-400">{(p.price / 100).toFixed(2)} per 100g</div>
</div>
</div>


<div className="mt-3 flex items-center justify-between">
<div className="text-xs text-yellow-500 flex items-center">
<Icon /> {p.rating}.0
</div>
<button onClick={() => onAdd(p)} className="px-3 py-1 text-sm bg-yellow-400 rounded-md">Add to trolley</button>
</div>
</div>
</div>
);
}