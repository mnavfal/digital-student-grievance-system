import React from 'react';

function FlowStep({ icon, title, description, isLast }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-slate-50 rounded-2xl p-6 shadow-xl w-64 text-center">
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
        <p className="text-slate-500 text-sm">{description}</p>
      </div>
      {!isLast && (
        <div className="text-5xl text-purple-400 my-4">↓</div>
      )}
    </div>
  );
}

export default FlowStep;
