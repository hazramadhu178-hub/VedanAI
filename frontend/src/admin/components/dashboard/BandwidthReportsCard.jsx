import React, { useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BANDWIDTH_DATA } from '../../data/dashboardData';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);
export const BandwidthReportsCard = () => {
  const [activeTab, setActiveTab] = useState('tab1');
  const current = activeTab === 'tab1' ? BANDWIDTH_DATA.tab1 : BANDWIDTH_DATA.tab2;
  const lineData = {
    labels: current.labels,
    datasets: [
      {
        label: 'Outbound Traffic (Gbps)',
        data: current.redSeries,
        borderColor: '#c92131',
        backgroundColor: '#c92131',
        borderWidth: 2.15,
        pointRadius: 2.5,
        pointHoverRadius: 5,
        pointBackgroundColor: '#c92131',
        pointBorderColor: '#c92131',
        tension: 0.42,
        fill: false,
      },
      {
        label: 'Inbound Traffic (Gbps)',
        data: current.blueSeries,
        borderColor: '#0d6efd',
        backgroundColor: '#0d6efd',
        borderWidth: 2.15,
        pointRadius: 2.5,
        pointHoverRadius: 5,
        pointBackgroundColor: '#0d6efd',
        pointBorderColor: '#0d6efd',
        tension: 0.42,
        fill: false,
      },
    ],
  };
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 450,
    },
    layout: {
      padding: {
        top: 10,
        bottom: 10,
        left: 8,
        right: 8,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(33, 37, 41, 0.92)',
        padding: 10,
        cornerRadius: 4,
        titleFont: { size: 12, weight: 'bold' },
        bodyFont: { size: 12 },
      },
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
        min: 0,
        max: 103,
      },
    },
  };
  return (
    <div className="bg-white rounded-[4px] architect-card-shadow border border-black/[0.03]">
      {/* Card Header */}
      <div className="h-[54px] px-5 border-b border-[rgba(26,54,126,0.11)] flex items-center justify-between">
        <h2 className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#495057]">
          BANDWIDTH REPORTS
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('tab1')}
            className={`px-3 py-[5.5px] rounded-[4px] text-[12px] font-medium transition-all cursor-pointer ${
              activeTab === 'tab1' ? 'bg-[#683f76] text-white shadow-xs' : 'text-[#495057] hover:bg-[#f1f4f6]'
            }`}
          >
            Tab 1
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tab2')}
            className={`px-3 py-[5.5px] rounded-[4px] text-[12px] font-medium transition-all cursor-pointer ${
              activeTab === 'tab2' ? 'bg-[#683f76] text-white shadow-xs' : 'text-[#495057] hover:bg-[#f1f4f6]'
            }`}
          >
            Tab 2
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="px-6 pt-6 pb-6">
        {/* Dual Smooth Bezier Curve Chart */}
        <div className="h-[296px] w-full">
          <Line data={lineData} options={lineOptions} />
        </div>

        {/* Highlight Callout */}
        <div className="mt-3 mb-6 text-center text-[12.5px]">
          <span className="text-[#f7b924] font-semibold">
            {current.highlightArrow} {current.highlightPercent}
          </span>{' '}
          <span className="text-[#6c757d]">{current.highlightLabel}</span>
        </div>

        {/* 2x2 Progress Bars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-1">
          {current.stats.map((stat) => (
            <div key={stat.id}>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-[23px] font-bold text-[#495057] leading-none">{stat.percentage}%</span>
                <span className="text-[12.5px] text-[#adb5bd] font-normal truncate ml-2">{stat.label}</span>
              </div>
              <div className="w-full h-[8px] bg-[#e9ecef] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${stat.percentage}%`,
                    backgroundColor: stat.barColor,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
