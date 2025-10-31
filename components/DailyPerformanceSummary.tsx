import React from 'react';
import { Account } from '../types';
import Card from './shared/Card';
import { formatCurrency } from '../utils/helpers';
import { AnalyticsIcon } from './icons/Icons';

interface DailyPerformanceSummaryProps {
  accounts: Account[];
  selectedAccountIds: string[];
}

const DailyPerformanceSummary: React.FC<DailyPerformanceSummaryProps> = ({ accounts, selectedAccountIds }) => {
  const selectedAccounts = accounts.filter(acc => selectedAccountIds.includes(acc.id));

  if (selectedAccounts.length === 0) {
    return (
      <Card>
        <div className="text-center py-6">
          <AnalyticsIcon className="w-10 h-10 mx-auto text-gray-500" />
          <h3 className="mt-2 text-lg font-medium text-white">Daily Performance Summary</h3>
          <p className="mt-1 text-sm text-gray-400">Select one or more accounts to view your aggregated daily stats.</p>
        </div>
      </Card>
    );
  }

  const summary = selectedAccounts.reduce(
    (acc, account) => {
      acc.totalPnl += account.dailyPnl;
      acc.totalTrades += account.trades;
      acc.weightedWinRateSum += account.winRate * account.trades;
      return acc;
    },
    { totalPnl: 0, totalTrades: 0, weightedWinRateSum: 0 }
  );

  const avgWinRate = summary.totalTrades > 0 ? summary.weightedWinRateSum / summary.totalTrades : 0;
  const pnlColor = summary.totalPnl >= 0 ? 'text-green-400' : 'text-red-400';

  return (
    <Card title="Daily Performance Summary" icon={<AnalyticsIcon />}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div>
          <h4 className="text-sm font-medium text-gray-400">Today's P&L</h4>
          <p className={`text-2xl font-bold ${pnlColor} tracking-tight`}>
            {formatCurrency(summary.totalPnl)}
          </p>
        </div>
        <div className="sm:border-x border-gray-700">
          <h4 className="text-sm font-medium text-gray-400">Trades</h4>
          <p className="text-2xl font-bold text-white tracking-tight">
            {summary.totalTrades}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-400">Win Rate</h4>
          <p className="text-2xl font-bold text-white tracking-tight">
            {avgWinRate.toFixed(1)}%
          </p>
        </div>
      </div>
    </Card>
  );
};

export default DailyPerformanceSummary;