import React, { useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SALES_REPORT_DATA, TOP_AUTHORS_LAST, TOP_AUTHORS_CURRENT } from '../../data/dashboardData';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
export const SalesReportCard = ({ searchQuery = '' }) => {
  const [activeTab, setActiveTab] = useState('last');
  const rawChartData = activeTab === 'last' ? SALES_REPORT_DATA.last : SALES_REPORT_DATA.current;
  const rawAuthors = activeTab === 'last' ? TOP_AUTHORS_LAST : TOP_AUTHORS_CURRENT;
  const filteredAuthors = searchQuery.trim()
    ? rawAuthors.filter(
        (a) =>
          a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.role.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : rawAuthors;
  const chartData = {
    labels: rawChartData.labels,
    datasets: rawChartData.datasets.map((ds) => ({
      ...ds,
      borderWidth: 0,
      borderRadius: 0,
      barPercentage: 0.85,
      categoryPercentage: 0.78,
    })),
  };
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 400,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'center',
        labels: {
          boxWidth: 32,
          boxHeight: 10,
          padding: 12,
          color: '#666666',
          font: {
            size: 11,
            family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          },
        },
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
        grid: {
          color: 'rgba(0, 0, 0, 0.055)',
          drawTicks: true,
        },
        border: {
          color: 'rgba(0, 0, 0, 0.08)',
        },
        ticks: {
          color: '#666666',
          font: {
            size: 10.5,
          },
        },
      },
      y: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 10,
          color: '#666666',
          font: {
            size: 10.5,
          },
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.06)',
        },
        border: {
          color: 'rgba(0, 0, 0, 0.08)',
        },
      },
    },
  };
  const renderTrendBadge = (trend) => {
    if (trend === 'down') {
      return <ChevronDown className="w-[14px] h-[14px] text-[#d92550] stroke-[2.7]" />;
    }
    if (trend === 'up') {
      return <ChevronUp className="w-[14px] h-[14px] text-[#3ac47d] stroke-[2.7]" />;
    }
    return (
      <span
        className="inline-block w-[14px] h-[14px] rounded-full border-[4.5px] border-[#f7b924] bg-white shrink-0"
        title="Steady performance"
      />
    );
  };
  return (
    <div className="bg-white rounded-[4px] architect-card-shadow border border-black/[0.03]">
      {/* Card Header */}
      <div className="h-[54px] px-5 border-b border-[rgba(26,54,126,0.11)] flex items-center justify-between">
        <h2 className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#495057]">SALES REPORT</h2>

        <div className="h-full flex items-center gap-5">
          <button
            type="button"
            onClick={() => setActiveTab('last')}
            className={`relative h-full px-2 text-[13px] font-medium flex items-center transition-colors cursor-pointer ${
              activeTab === 'last' ? 'text-[#3f6ad8]' : 'text-[#495057] hover:text-[#3f6ad8]'
            }`}
          >
            Last
            {activeTab === 'last' && (
              <span className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] bg-[#3f6ad8] rounded-t-xs" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('current')}
            className={`relative h-full px-1 text-[13px] font-medium flex items-center transition-colors cursor-pointer ${
              activeTab === 'current' ? 'text-[#3f6ad8]' : 'text-[#495057] hover:text-[#3f6ad8]'
            }`}
          >
            Current
            {activeTab === 'current' && (
              <span className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] bg-[#3f6ad8] rounded-t-xs" />
            )}
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 pb-3">
        {/* Inner Floating Shadowed Bar Chart Card */}
        <div className="bg-white rounded-[4px] px-3 pt-2 pb-2.5 architect-inner-chart-shadow border border-black/[0.025]">
          <div className="h-[234px] w-full">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* TOP AUTHORS */}
        <div className="mt-5">
          <div className="text-[12px] font-normal uppercase tracking-[0.02em] text-[#979da6] mb-2.5">
            TOP AUTHORS
          </div>

          <div className="max-h-[182px] overflow-y-auto architect-scroll pr-1 divide-y divide-transparent">
            {filteredAuthors.length === 0 ? (
              <div className="py-6 text-center text-[13px] text-[#868e96]">
                No authors matching &ldquo;{searchQuery}&rdquo;
              </div>
            ) : (
              filteredAuthors.map((author) => (
                <div
                  key={author.id}
                  className="flex items-center justify-between py-[8.5px] hover:bg-[#f8f9fa] rounded px-1 -mx-1 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={author.avatar}
                      alt={author.name}
                      className="w-[38px] h-[38px] rounded-full object-cover shrink-0 border border-black/5"
                      onError={(e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&background=e0f3ff&color=3f6ad8`;
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-[#495057] truncate leading-tight">
                        {author.name}
                      </div>
                      <div className="text-[12px] text-[#868e96] truncate leading-tight mt-0.5">
                        {author.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-3">
                    <div className="text-[17px] leading-none flex items-baseline gap-1">
                      <span className="text-[#adb5bd] font-normal text-[15px]">$</span>
                      <span className="font-bold text-[#495057]">{author.amount}</span>
                    </div>
                    <div className="w-4 flex items-center justify-center">
                      {renderTrendBadge(author.trend)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
