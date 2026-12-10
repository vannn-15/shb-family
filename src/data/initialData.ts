import {
  BadgeItem,
  BudgetCategory,
  FamilyMember,
  NotificationItem,
  RedemptionHistoryItem,
  RewardItem,
  SavingsGoal,
  StockInfo,
  TransactionItem,
} from '../types';

export const IMAGES = {
  minhAnh:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3hIYG2bLUTEX_XFISTZjrBlLDuozplyobI8KleiHvCMHxFfFgwSKHrywnsrDXtSlW-cfqQORH1PjA8eSGrNXZymA7pEANaE1qHSgVCVCI66-q2puWNoud4lE9LjP4MbeMNO-3xOYptwT9MDg5eQq7mU_NPJWAEY7CpoRCYHoSzD0zL1QaPhbp3XtFUo8Osws94nHlP0w5V2z0dEy3mygiNRIMPFYFqzDaHj2o0u6zL0WfTgGSmtPLUg',
  hoangNam:
    'https://lh3.googleusercontent.com/aida/ALJJyrDUzKQ1PDZtxX8zgmkr_IEhgzod_ZngZ8YBIlMSAi8AsLjTjeUYVbjrcZ4_itDoOCUqOuhA68jAWRVlo-58fVLTknoOedkZohmrtAC-LFpfhNk6EgvGoO0xVDEWcq2hGDeym0ouZKHpuxhWeYxGt3iVpz2dzl6TvVAEEinnmaVGLSxjkjgYqjmon76QTyxqUXf6fTjLDZ-BblYeVX4F6cQx5b66VgCzCs4mm8rTVxKTY3g9bfU7',
  baoNgoc:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWYQmJkzJxaeWPSgS2SB5lz7G3GkGaPlBAuIfKvzi8qkAMjQFM59UFyg7OTcuNBPlD5IDHRhOPF8u0euiHaazWHrxRa2-cXGPkCQ8ad4aULlXFMIjPjVDuXgyOBwr2HxnI-zz3fDLfNcbPlhoKv3M2FD-lxuW2V3sFwKmMO2i2MfFF5hhFainR5SCPPiHOuipqZmHsunaqBQFkm7Vkh1buQv8D1z_cwzhPwICnDBmIMzKmBg',
  step2CashWalker:
    'https://lh3.googleusercontent.com/aida/ALJJyrCVAfrvI9ecf4qSSmoLz4RiAjq5titxNdpuNlSgMnU2qyl2-Pe7o-hgZ4Nww3-cMixcnIw_jjxaTUDRvbEvRXOf_p382xJ3_UHnuL0JtoBU0Mp_FTDhhLngQfrTv1Bc1cB02cNZiNpw5yGpCMRm_QNV4xhJPeZkzOoaACiHeBdwIzhPIPd_X1kF3sQTEwL8x3RSJOLO8YKY_Tkcny7TfQtFm-RKJ-tUo2G93FRo4Kpt6mnRYd_vtdGwazs',
};

export const INITIAL_MEMBERS: FamilyMember[] = [
  {
    id: 'minh-anh',
    name: 'Minh Anh',
    role: 'Chủ gia đình',
    avatarUrl: IMAGES.minhAnh,
    monthlySpent: 14200000,
  },
  {
    id: 'hoang-nam',
    name: 'Hoàng Nam',
    role: 'Phụ huynh',
    avatarUrl: IMAGES.hoangNam,
    monthlySpent: 13750000,
  },
  {
    id: 'bao-ngoc',
    name: 'Bảo Ngọc',
    role: 'Con',
    age: 14,
    avatarUrl: IMAGES.baoNgoc,
    allowanceLimit: 1000000,
    allowanceUsed: 650000,
    personalGoal: {
      title: 'Mua xe đạp',
      saved: 420000,
      target: 1500000,
    },
  },
  {
    id: 'gia-huy',
    name: 'Gia Huy',
    role: 'Con',
    age: 10,
    initials: 'GH',
    weeklyAllowance: {
      used: 120000,
      limit: 200000,
    },
  },
];

export const INITIAL_BUDGET_CATEGORIES: BudgetCategory[] = [
  {
    id: 'food',
    name: 'Ăn uống',
    icon: 'restaurant',
    spent: 5400000,
    limit: 6000000,
    tone: 'warning',
  },
  {
    id: 'education',
    name: 'Giáo dục',
    icon: 'school',
    spent: 3200000,
    limit: 5000000,
    tone: 'secondary',
  },
  {
    id: 'living',
    name: 'Sinh hoạt & Mua sắm',
    icon: 'home_work',
    spent: 3900000,
    limit: 9000000,
    tone: 'success',
  },
];

export const INITIAL_GOALS: SavingsGoal[] = [
  {
    id: 'travel',
    title: 'Quỹ du lịch Đà Nẵng',
    category: 'Du lịch',
    subtitle: 'Đà Nẵng • Mùa hè 2027',
    deadline: 'Hạn: 30/06/2027',
    saved: 12500000,
    target: 20000000,
    icon: 'flight_takeoff',
    tone: 'success',
  },
  {
    id: 'emergency',
    title: 'Quỹ dự phòng gia đình',
    category: 'Quỹ dự phòng',
    subtitle: 'Dự phòng 6 tháng sinh hoạt',
    deadline: 'Hạn: 31/12/2027',
    saved: 40000000,
    target: 50000000,
    icon: 'shield',
    tone: 'secondary',
  },
  {
    id: 'education',
    title: 'Quỹ học tập Bảo Ngọc',
    category: 'Giáo dục',
    subtitle: 'Khóa học ngoại ngữ & kỹ năng',
    deadline: 'Hạn: 01/09/2027',
    saved: 9000000,
    target: 20000000,
    icon: 'school',
    tone: 'warning',
  },
];

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-1',
    title: 'Siêu thị WinMart',
    subtitle: 'Hôm nay, 07:15 • Ăn uống',
    amount: 485000,
    type: 'expense',
    icon: 'shopping_bag',
  },
  {
    id: 'tx-2',
    title: 'Góp Quỹ du lịch gia đình',
    subtitle: 'Hôm qua, 20:30 • Hoàng Nam',
    amount: 2000000,
    type: 'income',
    icon: 'savings',
  },
  {
    id: 'tx-3',
    title: 'Học phí tiếng Anh Bảo Ngọc',
    subtitle: '04/12 • Minh Anh • Giáo dục',
    amount: 3200000,
    type: 'expense',
    icon: 'school',
  },
  {
    id: 'tx-4',
    title: 'Bữa tối cuối tuần',
    subtitle: '03/12 • Hoàng Nam • Ăn uống',
    amount: 860000,
    type: 'expense',
    icon: 'restaurant',
  },
];

export const REWARD_ITEMS: RewardItem[] = [
  {
    id: 'rw-shb-20k',
    title: 'Ưu đãi SHB 20.000 VNĐ',
    category: 'Ưu đãi SHB',
    cost: 10000,
    icon: 'account_balance',
    tone: 'primary',
  },
  {
    id: 'rw-shopping-50k',
    title: 'Voucher mua sắm 50.000 đ',
    category: 'Mua sắm',
    cost: 25000,
    icon: 'shopping_bag',
    tone: 'secondary',
  },
  {
    id: 'rw-lifestyle',
    title: 'Voucher phong cách sống',
    category: 'Sức khỏe',
    cost: 50000,
    subtitle: 'Trải nghiệm gia đình',
    icon: 'spa',
    tone: 'success',
  },
  {
    id: 'rw-dining-30k',
    title: 'Voucher Ăn uống gia đình 30K',
    category: 'Ăn uống',
    cost: 15000,
    subtitle: 'Áp dụng cuối tuần',
    icon: 'restaurant',
    tone: 'primary',
  },
];

export const INITIAL_REDEMPTION_HISTORY: RedemptionHistoryItem[] = [
  {
    id: 'red-1',
    title: 'Voucher siêu thị WinMart 20K',
    date: '01/12/2026',
    status: 'Đã sử dụng',
    points: 10000,
  },
];

export const INITIAL_STOCKS: StockInfo[] = [
  {
    ticker: 'SHB',
    name: 'Ngân hàng SHB',
    sector: 'Ngân hàng',
    price: 11450,
    openPrice: 11200,
    highPrice: 11550,
    lowPrice: 11150,
    changeAmount: 250,
    changePercent: 2.2,
    costBasis: 10800,
    shares: 1200,
    sparklinePoints: '2,22 14,18 26,20 38,10 58,6',
    chartPoints: '0,80 40,72 80,76 120,58 160,62 200,40 240,44 280,22 300,16',
    description:
      'Ngân hàng TMCP Sài Gòn - Hà Nội (SHB) hoạt động trong lĩnh vực ngân hàng bán lẻ, doanh nghiệp và ngân hàng số.',
    badgeStyle: 'primary',
  },
  {
    ticker: 'FPT',
    name: 'Tập đoàn FPT',
    sector: 'Công nghệ',
    price: 138200,
    openPrice: 136000,
    highPrice: 139000,
    lowPrice: 135400,
    changeAmount: 2200,
    changePercent: 1.6,
    costBasis: 130000,
    shares: 300,
    sparklinePoints: '2,20 16,15 28,16 42,8 58,4',
    chartPoints: '0,76 40,66 80,68 120,52 160,46 200,36 240,28 280,18 300,14',
    description:
      'Công ty Cổ phần FPT là doanh nghiệp công nghệ hàng đầu Việt Nam trong lĩnh vực chuyển đổi số, phần mềm và giáo dục.',
    badgeStyle: 'secondary',
  },
  {
    ticker: 'VNM',
    name: 'Vinamilk',
    sector: 'Tiêu dùng',
    price: 67500,
    openPrice: 68000,
    highPrice: 68300,
    lowPrice: 67200,
    changeAmount: -500,
    changePercent: -0.7,
    costBasis: 69000,
    shares: 250,
    sparklinePoints: '2,8 16,12 28,11 44,18 58,21',
    chartPoints: '0,22 40,30 80,28 120,44 160,42 200,56 240,62 280,74 300,78',
    description:
      'Công ty Cổ phần Sữa Việt Nam (Vinamilk) dẫn đầu ngành thực phẩm – đồ uống dinh dưỡng với mạng lưới phân phối rộng khắp.',
    badgeStyle: 'tertiary',
  },
];

export const INITIAL_BADGES: BadgeItem[] = [
  {
    id: 'badge-saver',
    title: 'Người tiết kiệm thông minh',
    description: 'Đạt 50% mục tiêu Quỹ du lịch gia đình',
    icon: 'savings',
    tone: 'success',
    unlocked: true,
  },
  {
    id: 'badge-active',
    title: 'Gia đình năng động',
    description: 'Đạt chuỗi 5 ngày đi bộ liên tiếp',
    icon: 'directions_walk',
    tone: 'tertiary',
    unlocked: true,
  },
  {
    id: 'badge-investor',
    title: 'Nhà đầu tư mới',
    description: 'Thực hiện giao dịch mô phỏng đầu tiên',
    icon: 'candlestick_chart',
    tone: 'secondary',
    unlocked: true,
  },
  {
    id: 'badge-learner',
    title: 'Người học tập chăm chỉ',
    description: 'Hoàn thành 2 bài học tài chính cơ bản',
    icon: 'school',
    tone: 'primary',
    unlocked: true,
  },
  {
    id: 'badge-family',
    title: 'Gia đình hoàn thành thử thách',
    description: 'Cả 4 thành viên cùng đạt mốc tuần',
    icon: 'lock',
    tone: 'secondary',
    unlocked: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Danh mục Ăn uống đạt 90% hạn mức',
    body: 'Bạn đã chi 5.400.000 / 6.000.000 VNĐ trong tháng 12.',
    time: '07:30 hôm nay',
    read: false,
    icon: 'warning',
  },
  {
    id: 'notif-2',
    title: 'Chúc mừng hoàn thành 5.000 bước!',
    body: 'Nhận ngay +100 Step2Point trong mục Thử thách hằng ngày.',
    time: '07:10 hôm nay',
    read: false,
    icon: 'directions_walk',
  },
  {
    id: 'notif-3',
    title: 'Hoàng Nam vừa góp Quỹ du lịch',
    body: '+2.000.000 VNĐ đã được chuyển vào Quỹ du lịch gia đình.',
    time: 'Hôm qua',
    read: false,
    icon: 'savings',
  },
];
