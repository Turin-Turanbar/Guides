import { GuideListPage } from '../components/moderator/GuideListPage';

export default function Attention() {
  return (
    <GuideListPage
      title="საყურადღებო"
      description="დახარვეზებული, შეჩერებული და გადახდის მოლოდინში მყოფი განცხადებები"
      tabs={[
        { value: 'defective', label: 'დახარვეზებული' },
        { value: 'suspended', label: 'შეჩერებული' },
        { value: 'pending_payment', label: 'გადახდის მოლოდინში' },
      ]}
    />
  );
}
