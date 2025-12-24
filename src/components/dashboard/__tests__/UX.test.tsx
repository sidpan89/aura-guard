import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DashboardSidebar } from '../DashboardSidebar';
import { MetricCard } from '../MetricCard';
import { DashboardHeader } from '../DashboardHeader';
import { Activity } from 'lucide-react';

describe('UX Improvements', () => {
  describe('DashboardSidebar', () => {
    it('filters navigation items when typing in search', () => {
      render(<DashboardSidebar />);
      const searchInput = screen.getByPlaceholderText('Search...');

      // Initial state: "Dashboard" should be visible
      expect(screen.getByText('Dashboard')).toBeInTheDocument();

      // Type "Findings"
      fireEvent.change(searchInput, { target: { value: 'Findings' } });
      expect(screen.getByText('Findings')).toBeInTheDocument();
      expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();

      // Type something that doesn't exist
      fireEvent.change(searchInput, { target: { value: 'NonExistentItem' } });
      expect(screen.getByText('No results found')).toBeInTheDocument();
    });
  });

  describe('MetricCard', () => {
    it('includes accessible trend text', () => {
      render(
        <MetricCard
          title="Test Metric"
          value="100"
          change={-10}
          icon={Activity}
        />
      );

      // Should show visible "-10%"
      expect(screen.getByText('10%')).toBeInTheDocument();

      // Should include sr-only text "Decreased by 10% (Improvement)"
      // Note: We assumed negative change is good (Improvement) in the code
      const srText = screen.getByText('Decreased by 10% (Improvement)');
      expect(srText).toHaveClass('sr-only');
    });

    it('handles positive change (regression) correctly', () => {
      render(
        <MetricCard
          title="Test Metric"
          value="100"
          change={10}
          icon={Activity}
        />
      );

      const srText = screen.getByText('Increased by 10% (Regression)');
      expect(srText).toHaveClass('sr-only');
    });
  });

  describe('DashboardHeader', () => {
    it('has accessible labels for buttons', () => {
      render(<DashboardHeader />);

      expect(screen.getByLabelText('Refresh data')).toBeInTheDocument();
      expect(screen.getByLabelText('Select time range')).toBeInTheDocument();
      expect(screen.getByLabelText('Filter results')).toBeInTheDocument();
      expect(screen.getByLabelText('Export report')).toBeInTheDocument();
      expect(screen.getByLabelText('View notifications')).toBeInTheDocument();
    });
  });
});
