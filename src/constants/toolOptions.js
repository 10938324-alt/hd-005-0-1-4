export const TOOL_CATEGORIES = [
  '电动工具',
  '户外装备',
  '家居用品',
  '维修工具',
  '厨房电器',
  '影音设备',
  '其他'
];

export const TOOL_CONDITIONS = ['全新', '九成新', '良好', '有使用痕迹', '需谨慎使用'];

export const TOOL_STATUSES = ['可借用', '已借出', '维护中'];

export const INCIDENT_TYPES = ['损坏', '配件丢失', '其他异常'];

export const INCIDENT_STATUSES = ['待协商', '协商中', '已归档'];

export const RESOLUTION_TYPES = ['无需赔偿', '部分赔偿', '等价替换'];

export const INITIAL_TOOLS = [
  {
    id: 'tool-drill',
    name: '博世冲击电钻',
    category: '电动工具',
    condition: '良好',
    location: '海棠苑 3 号楼',
    pricing: '押金50元',
    availability: '周末 9:00-18:00',
    contact: '王师傅 13800001111',
    photo: '',
    status: '可借用',
    ownerName: '王建国',
    shareCount: 12,
    borrowerReviews: [
      { id: 'br-1', rating: 5, text: '沟通准时，工具归还干净。', reviewer: '王建国', createdAt: '2026-05-18' }
    ],
    ownerReviews: [
      { id: 'or-1', rating: 5, text: '电钻很稳，钻墙效率高。', reviewer: '李女士', createdAt: '2026-05-12' },
      { id: 'or-2', rating: 4, text: '配件齐全，借还方便。', reviewer: '陈先生', createdAt: '2026-05-30' }
    ],
    incidents: [
      {
        id: 'inc-1',
        type: '配件丢失',
        reporter: '李女士',
        reporterRole: 'borrower',
        description: '归还时发现钻头套装缺少6mm钻头一个',
        note: '借用前已确认全套配件齐全，钻头可能在使用过程中不慎遗失在工地。已仔细搜索借用现场未找到。',
        resolution: '部分赔偿',
        resolutionDetail: '赔偿20元',
        status: '已归档',
        createdAt: '2026-04-20T10:30:00.000Z',
        resolvedAt: '2026-04-21T15:00:00.000Z'
      }
    ],
    createdAt: '2026-05-01T09:00:00.000Z'
  },
  {
    id: 'tool-ladder',
    name: '折叠人字梯',
    category: '家居用品',
    condition: '九成新',
    location: '梧桐里南区',
    pricing: '免费借用',
    availability: '工作日晚上或周日全天',
    contact: '赵女士 微信 zhao-tools',
    photo: '',
    status: '已借出',
    ownerName: '赵敏',
    shareCount: 18,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-3', rating: 5, text: '梯子很稳，搬运也方便。', reviewer: '周阿姨', createdAt: '2026-04-20' },
      { id: 'or-4', rating: 5, text: '邻里共享很省心。', reviewer: '刘先生', createdAt: '2026-05-06' }
    ],
    incidents: [],
    createdAt: '2026-04-10T14:30:00.000Z'
  },
  {
    id: 'tool-projector',
    name: '便携投影仪',
    category: '影音设备',
    condition: '良好',
    location: '星河湾东门',
    pricing: '日租10元',
    availability: '提前一天预约',
    contact: '林同学 18600002222',
    photo: '',
    status: '可借用',
    ownerName: '林晨',
    shareCount: 9,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-5', rating: 4, text: '画面清楚，适合家庭观影。', reviewer: '孙先生', createdAt: '2026-05-25' }
    ],
    incidents: [
      {
        id: 'inc-2',
        type: '损坏',
        reporter: '林晨',
        reporterRole: 'owner',
        description: '镜头表面有轻微划痕，可能影响投影效果',
        resolution: '无需赔偿',
        resolutionDetail: '划痕不影响正常使用，不予追究',
        status: '已归档',
        createdAt: '2026-05-10T20:00:00.000Z',
        resolvedAt: '2026-05-11T09:30:00.000Z'
      }
    ],
    createdAt: '2026-05-15T19:20:00.000Z'
  }
];
