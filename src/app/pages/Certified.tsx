import { GuideListPage } from '../components/moderator/GuideListPage';

export default function Certified() {
  return (
    <GuideListPage
      title="სერთიფიცირებული"
      description="სერთიფიცირებული გიდების სია"
      tabs={[{ value: 'certified', label: 'სერთიფიცირებული' }]}
      hideTabs
    />
  );
}
