import { GuideListPage } from '../components/moderator/GuideListPage';

export default function Applications() {
  return (
    <GuideListPage
      title="განცხადებები"
      description="ახალი, პროცესში და კატეგორიის დამატების განცხადებები"
      tabs={[
        { value: 'new', label: 'ახალი განცხადებები' },
        { value: 'updating', label: 'განახლების პროცესში' },
        { value: 'category_add', label: 'კატეგორიის დამატება' },
      ]}
    />
  );
}
