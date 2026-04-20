export type Status =
  | 'certified'
  | 'pending_payment'
  | 'defective'
  | 'suspended'
  | 'reviewing'
  | 'category_change'
  | 'registering';

export type Category = 'სამთო' | 'ალპური' | 'სათხილამურო';

export type TabType =
  | 'new'
  | 'updating'
  | 'category_add'
  | 'defective'
  | 'suspended'
  | 'pending_payment'
  | 'certified';

export interface GuideDocument {
  id: string;
  name: string;
  expiryDate: string;
  docStatus: 'valid' | 'expiring' | 'expired';
  fileName: string;
}

export interface ActivityEntry {
  id: string;
  date: string;
  action: string;
  moderator: string;
  status?: Status;
  comment?: string;
}

export interface Guide {
  id: string;
  personalId: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  categories: Category[];
  registrationDate: string;
  status: Status;
  tabType: TabType;
  nationality: string;
  dateOfBirth: string;
  address: string;
  documents: GuideDocument[];
  activityLog: ActivityEntry[];
  lockedBy?: string;
}

export interface Moderator {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  createdAt: string;
  permissions: {
    confirmApplication: boolean;
    defectApplication: boolean;
    editApplication: boolean;
    deleteApplication: boolean;
    mountainCategory: boolean;
    alpineCategory: boolean;
    skiCategory: boolean;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}

const defaultDocs: GuideDocument[] = [
  { id: 'd1', name: 'პასპორტი', expiryDate: '2027-03-15', docStatus: 'valid', fileName: 'passport_scan.pdf' },
  { id: 'd2', name: 'სამედიცინო ცნობა', expiryDate: '2025-06-01', docStatus: 'expiring', fileName: 'medical_cert.pdf' },
  { id: 'd3', name: 'კვალიფიკაციის სერთიფიკატი', expiryDate: '2026-11-20', docStatus: 'valid', fileName: 'qualification.pdf' },
  { id: 'd4', name: 'სადაზღვევო პოლისი', expiryDate: '2024-12-31', docStatus: 'expired', fileName: 'insurance.pdf' },
];

const defaultLog: ActivityEntry[] = [
  { id: 'l1', date: '2025-04-10 14:32', action: 'განაცხადი შემოვიდა სისტემაში', moderator: 'სისტემა', status: 'registering' },
  { id: 'l2', date: '2025-04-11 09:15', action: 'განაცხადი გადაეცა განხილვაზე', moderator: 'ნინო კვარაცხელია', status: 'reviewing' },
  { id: 'l3', date: '2025-04-12 11:40', action: 'დოკუმენტები გადამოწმდა', moderator: 'ნინო კვარაცხელია', comment: 'ყველა დოკუმენტი სრულყოფილია' },
];

export const guides: Guide[] = [
  // NEW APPLICATIONS (4)
  {
    id: 'g1',
    personalId: '01234567890',
    firstName: 'მარიამ',
    lastName: 'გელაშვილი',
    phone: '+995 599 123 456',
    email: 'mariam.gelashvili@gmail.com',
    categories: ['სამთო', 'ალპური'],
    registrationDate: '2025-04-08',
    status: 'reviewing',
    tabType: 'new',
    nationality: 'საქართველო',
    dateOfBirth: '1990-05-14',
    address: 'თბილისი, ვაზისუბანი, IV კვ., კ.3',
    documents: defaultDocs,
    activityLog: defaultLog,
    lockedBy: 'ლევან ჩიქოვანი',
  },
  {
    id: 'g2',
    personalId: '09876543210',
    firstName: 'გიორგი',
    lastName: 'ბერიძე',
    phone: '+995 577 234 567',
    email: 'g.beridze@mail.ru',
    categories: ['სამთო'],
    registrationDate: '2025-04-09',
    status: 'reviewing',
    tabType: 'new',
    nationality: 'საქართველო',
    dateOfBirth: '1985-11-22',
    address: 'ქუთაისი, ოქროს კ. N12',
    documents: [defaultDocs[0], defaultDocs[2]],
    activityLog: [defaultLog[0], defaultLog[1]],
  },
  {
    id: 'g3',
    personalId: '02345678901',
    firstName: 'ლუკა',
    lastName: 'შენგელია',
    phone: '+995 551 345 678',
    email: 'luka.sh@yahoo.com',
    categories: ['სათხილამურო'],
    registrationDate: '2025-04-10',
    status: 'reviewing',
    tabType: 'new',
    nationality: 'საქართველო',
    dateOfBirth: '1993-07-08',
    address: 'გუდაური, სასტუმრო №4',
    documents: defaultDocs,
    activityLog: [defaultLog[0]],
  },
  {
    id: 'g4',
    personalId: '03456789012',
    firstName: 'ანა',
    lastName: 'ჯანელიძე',
    phone: '+995 598 456 789',
    email: 'ana.janelid@hotmail.com',
    categories: ['ალპური', 'სათხილამურო'],
    registrationDate: '2025-04-11',
    status: 'reviewing',
    tabType: 'new',
    nationality: 'საქართველო',
    dateOfBirth: '1997-02-28',
    address: 'თბილისი, ვარკეთილი II, N7',
    documents: [defaultDocs[0], defaultDocs[1], defaultDocs[3]],
    activityLog: [defaultLog[0], defaultLog[1]],
  },
  // UPDATING (3)
  {
    id: 'g5',
    personalId: '04567890123',
    firstName: 'სოფიო',
    lastName: 'ჩხეიძე',
    phone: '+995 555 567 890',
    email: 'sopio.chkh@gmail.com',
    categories: ['სამთო'],
    registrationDate: '2025-03-15',
    status: 'reviewing',
    tabType: 'updating',
    nationality: 'საქართველო',
    dateOfBirth: '1988-09-03',
    address: 'ბათუმი, ჩაქვი, ქ. N18',
    documents: defaultDocs,
    activityLog: [...defaultLog, { id: 'l4', date: '2025-04-01 10:00', action: 'სერთიფიკატის განახლების მოთხოვნა', moderator: 'სოფიო ჩხეიძე' }],
  },
  {
    id: 'g6',
    personalId: '05678901234',
    firstName: 'ზურაბ',
    lastName: 'მეფარიშვილი',
    phone: '+995 593 678 901',
    email: 'zurab.mepar@yahoo.com',
    categories: ['სამთო', 'ალპური', 'სათხილამურო'],
    registrationDate: '2025-03-20',
    status: 'reviewing',
    tabType: 'updating',
    nationality: 'საქართველო',
    dateOfBirth: '1982-12-19',
    address: 'მცხეთა, ქ. N5',
    documents: [defaultDocs[0], defaultDocs[2]],
    activityLog: defaultLog,
  },
  {
    id: 'g7',
    personalId: '06789012345',
    firstName: 'ეკა',
    lastName: 'ლომიძე',
    phone: '+995 579 789 012',
    email: 'eka.lomidze@gmail.com',
    categories: ['სამთო'],
    registrationDate: '2025-03-25',
    status: 'reviewing',
    tabType: 'updating',
    nationality: 'საქართველო',
    dateOfBirth: '1991-04-10',
    address: 'გორი, ქ. N22',
    documents: defaultDocs,
    activityLog: defaultLog,
  },
  // CATEGORY ADD (3)
  {
    id: 'g8',
    personalId: '07890123456',
    firstName: 'ვახტანგ',
    lastName: 'ნაკაშიძე',
    phone: '+995 596 890 123',
    email: 'vakhtang.n@mail.ge',
    categories: ['სამთო', 'ალპური'],
    registrationDate: '2025-02-10',
    status: 'category_change',
    tabType: 'category_add',
    nationality: 'საქართველო',
    dateOfBirth: '1986-08-27',
    address: 'ყაზბეგი, ქ. N3',
    documents: defaultDocs,
    activityLog: [...defaultLog, { id: 'l4', date: '2025-04-05 16:20', action: 'კატეგორიის დამატების მოთხოვნა: სათხილამურო', moderator: 'ვახტანგ ნაკაშიძე' }],
  },
  {
    id: 'g9',
    personalId: '08901234567',
    firstName: 'თამარ',
    lastName: 'ბაგრატიონი',
    phone: '+995 558 901 234',
    email: 't.bagrationi@gmail.com',
    categories: ['სათხილამურო'],
    registrationDate: '2025-01-30',
    status: 'category_change',
    tabType: 'category_add',
    nationality: 'საქართველო',
    dateOfBirth: '1994-01-15',
    address: 'ბახმარო, ქ. N7',
    documents: [defaultDocs[0], defaultDocs[1]],
    activityLog: defaultLog,
  },
  {
    id: 'g10',
    personalId: '09012345678',
    firstName: 'ირაკლი',
    lastName: 'ხარჩილავა',
    phone: '+995 571 012 345',
    email: 'irakli.kh@hotmail.com',
    categories: ['ალპური'],
    registrationDate: '2025-02-05',
    status: 'category_change',
    tabType: 'category_add',
    nationality: 'საქართველო',
    dateOfBirth: '1989-06-30',
    address: 'ამბროლაური, ქ. N14',
    documents: defaultDocs,
    activityLog: defaultLog,
  },
  // DEFECTIVE (2)
  {
    id: 'g11',
    personalId: '01122334455',
    firstName: 'ნატია',
    lastName: 'კვირიკაშვილი',
    phone: '+995 597 112 233',
    email: 'natia.kv@gmail.com',
    categories: ['სამთო'],
    registrationDate: '2025-03-01',
    status: 'defective',
    tabType: 'defective',
    nationality: 'საქართველო',
    dateOfBirth: '1992-10-05',
    address: 'თბილისი, ისანი, ქ. N44',
    documents: defaultDocs,
    activityLog: [
      ...defaultLog,
      { id: 'l4', date: '2025-04-08 13:10', action: 'განაცხადი დახარვეზდა', moderator: 'ნინო კვარაცხელია', comment: 'სამედიცინო ცნობა ვადაგასულია, გთხოვთ განაახლოთ.' },
    ],
  },
  {
    id: 'g12',
    personalId: '02233445566',
    firstName: 'მიხეილ',
    lastName: 'გოგბაიძე',
    phone: '+995 595 223 344',
    email: 'm.gogbaidze@mail.ru',
    categories: ['ალპური', 'სათხილამურო'],
    registrationDate: '2025-03-10',
    status: 'defective',
    tabType: 'defective',
    nationality: 'საქართველო',
    dateOfBirth: '1987-03-22',
    address: 'ბაკურიანი, ქ. N2',
    documents: defaultDocs,
    activityLog: [
      ...defaultLog,
      { id: 'l4', date: '2025-04-09 09:55', action: 'განაცხადი დახარვეზდა', moderator: 'ნინო კვარაცხელია', comment: 'კვალიფიკაციის სერთიფიკატი ბლანშია' },
    ],
  },
  // SUSPENDED (2)
  {
    id: 'g13',
    personalId: '03344556677',
    firstName: 'ლელა',
    lastName: 'ხაჭაპური',
    phone: '+995 593 334 455',
    email: 'lela.khach@gmail.com',
    categories: ['სამთო'],
    registrationDate: '2024-11-15',
    status: 'suspended',
    tabType: 'suspended',
    nationality: 'საქართველო',
    dateOfBirth: '1983-07-14',
    address: 'ახალციხე, ქ. N8',
    documents: defaultDocs,
    activityLog: [
      ...defaultLog,
      { id: 'l4', date: '2025-01-10 11:00', action: 'სერთიფიკატი შეჩერდა', moderator: 'ადმინ გელაშვილი', comment: 'მომხმარებელის განაცხადით' },
    ],
  },
  {
    id: 'g14',
    personalId: '04455667788',
    firstName: 'სანდრო',
    lastName: 'ელიშვილი',
    phone: '+995 577 445 566',
    email: 'sandro.el@yahoo.com',
    categories: ['სამთო', 'ალპური'],
    registrationDate: '2024-10-20',
    status: 'suspended',
    tabType: 'suspended',
    nationality: 'საქართველო',
    dateOfBirth: '1980-12-01',
    address: 'ზუგდიდი, ქ. N15',
    documents: defaultDocs,
    activityLog: [
      ...defaultLog,
      { id: 'l4', date: '2024-12-20 15:30', action: 'სერთიფიკატი შეჩერდა', moderator: 'ადმინ გელაშვილი', comment: 'სტანდარტების შეუსაბამობა' },
    ],
  },
  // PENDING PAYMENT (3)
  {
    id: 'g15',
    personalId: '05566778899',
    firstName: 'ქეთევან',
    lastName: 'ახვლედიანი',
    phone: '+995 599 556 677',
    email: 'ketevan.akh@gmail.com',
    categories: ['ალპური'],
    registrationDate: '2025-04-01',
    status: 'pending_payment',
    tabType: 'pending_payment',
    nationality: 'საქართველო',
    dateOfBirth: '1995-09-17',
    address: 'თბილისი, საბურთალო, ქ. N30',
    documents: defaultDocs,
    activityLog: defaultLog,
  },
  {
    id: 'g16',
    personalId: '06677889900',
    firstName: 'დავით',
    lastName: 'მამულაშვილი',
    phone: '+995 555 667 788',
    email: 'davit.mam@mail.ge',
    categories: ['სამთო', 'სათხილამურო'],
    registrationDate: '2025-04-02',
    status: 'pending_payment',
    tabType: 'pending_payment',
    nationality: 'საქართველო',
    dateOfBirth: '1990-03-25',
    address: 'ქუთაისი, ბაღდადი, ქ. N7',
    documents: [defaultDocs[0], defaultDocs[2]],
    activityLog: defaultLog,
  },
  {
    id: 'g17',
    personalId: '07788990011',
    firstName: 'ნინო',
    lastName: 'ჯობავა',
    phone: '+995 571 778 899',
    email: 'nino.jobava@gmail.com',
    categories: ['სათხილამურო'],
    registrationDate: '2025-04-03',
    status: 'pending_payment',
    tabType: 'pending_payment',
    nationality: 'საქართველო',
    dateOfBirth: '1998-11-12',
    address: 'ბახმარო, ქ. N3',
    documents: defaultDocs,
    activityLog: defaultLog,
  },
  // CERTIFIED (8)
  {
    id: 'g18', personalId: '08899001122', firstName: 'გოჩა', lastName: 'ნიჟარაძე',
    phone: '+995 599 889 900', email: 'gocha.nizh@gmail.com', categories: ['სამთო', 'ალპური'],
    registrationDate: '2024-06-10', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1978-04-20', address: 'სტეფანწმინდა, ქ. N1',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-06-20 10:00', action: 'სერთიფიკატი გაიცა', moderator: 'ნინო კვარაცხელია', status: 'certified' }],
  },
  {
    id: 'g19', personalId: '09900112233', firstName: 'მანანა', lastName: 'ყიფიანი',
    phone: '+995 577 990 011', email: 'manana.k@mail.ru', categories: ['სამთო'],
    registrationDate: '2024-07-15', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1985-08-08', address: 'ფასანაური, ქ. N6',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-07-25 14:00', action: 'სერთიფიკატი გაიცა', moderator: 'ლევან ჩიქოვანი', status: 'certified' }],
  },
  {
    id: 'g20', personalId: '01011121314', firstName: '��ექა', lastName: 'სიჭინავა',
    phone: '+995 595 101 112', email: 'beka.sich@yahoo.com', categories: ['სამთო', 'ალპური', 'სათხილამურო'],
    registrationDate: '2024-08-01', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1988-02-14', address: 'მ���სტია, ქ. N2',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-08-12 11:30', action: 'სერთიფიკატი გაიცა', moderator: 'ნინო კვარაცხელია', status: 'certified' }],
  },
  {
    id: 'g21', personalId: '01516171819', firstName: 'ელენე', lastName: 'ჯაფარიძე',
    phone: '+995 558 151 617', email: 'elene.japar@gmail.com', categories: ['ალპური'],
    registrationDate: '2024-09-05', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1992-06-22', address: 'გუდაური, ქ. N8',
    documents: [defaultDocs[0], defaultDocs[2]], activityLog: [...defaultLog, { id: 'l4', date: '2024-09-15 09:00', action: 'სერთიფიკატი გაიცა', moderator: 'ლევან ჩიქოვანი', status: 'certified' }],
  },
  {
    id: 'g22', personalId: '02021222324', firstName: 'ლაშა', lastName: 'ქართველიშვილი',
    phone: '+995 593 202 122', email: 'lasha.kart@mail.ge', categories: ['სამთო', 'სათხილამურო'],
    registrationDate: '2024-10-10', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1986-11-30', address: 'ბაკურიანი, ქ. N11',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-10-22 15:45', action: 'სერთიფიკატი გაიცა', moderator: 'ნინო კვარაცხელია', status: 'certified' }],
  },
  {
    id: 'g23', personalId: '02526272829', firstName: 'ნათია', lastName: 'ბიჭიკაშვილი',
    phone: '+995 579 252 627', email: 'natia.bich@gmail.com', categories: ['სათხილამურო'],
    registrationDate: '2024-11-01', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1996-03-16', address: 'ქუთაისი, ქ. N29',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-11-14 13:00', action: 'სერთიფიკატი გაიცა', moderator: 'ლევან ჩიქოვანი', status: 'certified' }],
  },
  {
    id: 'g24', personalId: '03031323334', firstName: 'ზვიად', lastName: 'ასათიანი',
    phone: '+995 596 303 132', email: 'zviad.asatiani@yahoo.com', categories: ['სამთო'],
    registrationDate: '2024-12-05', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1984-09-09', address: 'ხელვაჩაური, ქ. N5',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2024-12-18 10:30', action: 'სერთიფიკატი გაიცა', moderator: 'ნინო კვარაცხელია', status: 'certified' }],
  },
  {
    id: 'g25', personalId: '03536373839', firstName: 'ანი', lastName: 'გოგიჩაიშვილი',
    phone: '+995 577 353 637', email: 'ani.gogich@gmail.com', categories: ['ალპური', 'სათხილამურო'],
    registrationDate: '2025-01-10', status: 'certified', tabType: 'certified',
    nationality: 'საქართველო', dateOfBirth: '1993-12-25', address: 'ამბროლაური, ქ. N33',
    documents: defaultDocs, activityLog: [...defaultLog, { id: 'l4', date: '2025-01-24 16:00', action: 'სერთიფიკატი გაიცა', moderator: 'ლევან ჩიქოვანი', status: 'certified' }],
  },
];

export const tabCounts: Record<TabType, number> = {
  new: guides.filter((g) => g.tabType === 'new').length,
  updating: guides.filter((g) => g.tabType === 'updating').length,
  category_add: guides.filter((g) => g.tabType === 'category_add').length,
  defective: guides.filter((g) => g.tabType === 'defective').length,
  suspended: guides.filter((g) => g.tabType === 'suspended').length,
  pending_payment: guides.filter((g) => g.tabType === 'pending_payment').length,
  certified: guides.filter((g) => g.tabType === 'certified').length,
};

export const moderators: Moderator[] = [
  {
    id: 'm1', firstName: 'ნინო', lastName: 'კვარაცხელია',
    email: 'nino.kv@tourism.gov.ge', phone: '+995 599 111 222',
    status: 'active', createdAt: '2024-01-15',
    permissions: { confirmApplication: true, defectApplication: true, editApplication: true, deleteApplication: false, mountainCategory: true, alpineCategory: true, skiCategory: true },
  },
  {
    id: 'm2', firstName: 'ლევან', lastName: 'ჩიქოვანი',
    email: 'levan.ch@tourism.gov.ge', phone: '+995 577 222 333',
    status: 'active', createdAt: '2024-02-20',
    permissions: { confirmApplication: true, defectApplication: true, editApplication: false, deleteApplication: false, mountainCategory: true, alpineCategory: false, skiCategory: false },
  },
  {
    id: 'm3', firstName: 'მარინე', lastName: 'ოქრუაშვილი',
    email: 'marine.okr@tourism.gov.ge', phone: '+995 555 333 444',
    status: 'active', createdAt: '2024-03-10',
    permissions: { confirmApplication: true, defectApplication: true, editApplication: true, deleteApplication: false, mountainCategory: false, alpineCategory: true, skiCategory: true },
  },
  {
    id: 'm4', firstName: 'ბაქარ', lastName: 'ხიდაშელი',
    email: 'bakar.kh@tourism.gov.ge', phone: '+995 591 444 555',
    status: 'inactive', createdAt: '2024-05-01',
    permissions: { confirmApplication: false, defectApplication: false, editApplication: false, deleteApplication: false, mountainCategory: false, alpineCategory: false, skiCategory: false },
  },
  {
    id: 'm5', firstName: 'ქეთევან', lastName: 'ზარდიაშვილი',
    email: 'ketevan.z@tourism.gov.ge', phone: '+995 596 555 666',
    status: 'active', createdAt: '2024-07-18',
    permissions: { confirmApplication: true, defectApplication: true, editApplication: true, deleteApplication: true, mountainCategory: true, alpineCategory: true, skiCategory: true },
  },
];

export const faqItems: FAQItem[] = [
  { id: 'f1', order: 1, question: 'სად შემიძლია სერტიფიკატის განახლება?', answer: 'სერტიფიკატის განახლება შესაძლებელია ოფიციალური ვებ-გვერდის მეშვეობით. სისტემაში შესვლის შემდეგ, „ჩემი სერტიფიკატი" განყოფილებაში აირჩიეთ „განახლების მოთხოვნა" და მიყევით ინსტრუქციებს.' },
  { id: 'f2', order: 2, question: 'რა დოკუმენტებია საჭირო სერტიფიკაციისთვის?', answer: 'საჭიროა: მოქმედი პასპორტი ან პირადობის მოწმობა, სამედიცინო ცნობა (გაცემული ბოლო 6 თვის განმავლობაში), კვალიფიკაციის სერთიფიკატი, განათლების დიპლომი, სადაზღვევო პოლისი.' },
  { id: 'f3', order: 3, question: 'რამდენ ხანს მოქმედებს სერტიფიკატი?', answer: 'სერტიფიკატი მოქმედებს 3 წლის განმავლობაში. ვადის ამოწურვამდე 3 თვით ადრე მიიღებთ შეხსენებას ელ-ფოსტაზე.' },
  { id: 'f4', order: 4, question: 'რა ღირს სერტიფიკაცია?', answer: 'სერტიფიკაციის სახელმწიფო მოსაკრებელია 150 ლარი. გადახდა შესაძლებელია ნებისმიერ კომერციულ ბანკში ან ბანკის ონლაინ-სერვისის გამოყენებით.' },
  { id: 'f5', order: 5, question: 'კატეგორიების დამატება შესაძლებელია?', answer: 'დიახ, სერტიფიცირებულ გიდს შეუძლია დაამატოს ახალი კატეგორია. ამისათვის საჭიროა შესაბამისი კვალიფიკაციის დამადასტურებელი დოკუმენტების წარდგენა.' },
  { id: 'f6', order: 6, question: 'რა ხდება სერტიფიკატის შეჩერების შემდეგ?', answer: 'შეჩერებული სერტიფიკატის მქონე გიდს ეკრძალება ტურისტული საქმიანობის განხორციელება. განახლებისათვის საჭიროა შეჩერების მიზეზის აღმოფხვრა და ხელახლა განხილვის მოთხოვნა.' },
  { id: 'f7', order: 7, question: 'როგორ ვიმოქმედოთ, თუ დოკუმენტი დაიკარგა?', answer: 'დოკუმენტის დაკარგვის შემთხვევაში, გთხოვთ დაუკავშირდეთ ეროვნულ ტურიზმის ადმინისტრაციას ელ-ფოსტით: certification@tourism.gov.ge.' },
  { id: 'f8', order: 8, question: 'შეიძლება სხვა ქვეყნის მოქალაქეს მიიღოს სერტიფიკატი?', answer: 'დიახ, სხვა ქვეყნის მოქალაქეებს შეუძლიათ მიიღონ სერტიფიკატი. დამატებით საჭიროა ქართული ენის B2 დონის ცოდნის დამადასტურებელი დოკუმენტი.' },
];