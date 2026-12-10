import React from 'react';
import { AppShell } from './components/CommonUI';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { BadgesScreen } from './screens/BadgesScreen';
import { FamilyBudgetScreen } from './screens/FamilyBudgetScreen';
import { FamilyFinanceScreen } from './screens/FamilyFinanceScreen';
import { FamilyGoalsScreen } from './screens/FamilyGoalsScreen';
import { FamilyMembersScreen } from './screens/FamilyMembersScreen';
import { HealthConnectScreen } from './screens/HealthConnectScreen';
import { HomeScreen } from './screens/HomeScreen';
import { InvestPlayCompareScreen } from './screens/InvestPlayCompareScreen';
import { InvestPlayDetailScreen } from './screens/InvestPlayDetailScreen';
import { InvestPlayPortfolioScreen } from './screens/InvestPlayPortfolioScreen';
import { InvestPlayScreen } from './screens/InvestPlayScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RewardsCenterScreen } from './screens/RewardsCenterScreen';
import { Step2CashChallengeScreen } from './screens/Step2CashChallengeScreen';
import { Step2CashRewardsScreen } from './screens/Step2CashRewardsScreen';
import { Step2CashScreen } from './screens/Step2CashScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useAppState();

  switch (currentScreen) {
    case 'home':
      return <HomeScreen />;
    case 'family-finance':
      return <FamilyFinanceScreen />;
    case 'family-budget':
      return <FamilyBudgetScreen />;
    case 'family-goals':
      return <FamilyGoalsScreen />;
    case 'family-members':
      return <FamilyMembersScreen />;
    case 'step2cash':
      return <Step2CashScreen />;
    case 'step2cash-challenge':
      return <Step2CashChallengeScreen />;
    case 'step2cash-rewards':
      return <Step2CashRewardsScreen />;
    case 'health-connect':
      return <HealthConnectScreen />;
    case 'rewards-center':
      return <RewardsCenterScreen />;
    case 'badges':
      return <BadgesScreen />;
    case 'investplay':
      return <InvestPlayScreen />;
    case 'investplay-portfolio':
      return <InvestPlayPortfolioScreen />;
    case 'investplay-detail':
      return <InvestPlayDetailScreen />;
    case 'investplay-compare':
      return <InvestPlayCompareScreen />;
    case 'profile':
      return <ProfileScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <AppStateProvider>
      <AppShell>
        <ScreenRouter />
      </AppShell>
    </AppStateProvider>
  );
}
