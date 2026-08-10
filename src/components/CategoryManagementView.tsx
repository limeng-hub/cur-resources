import React, { useState } from 'react';
import {
  FolderTree,
  Layers,
  Plus,
  Search,
  ChevronRight,
  ChevronDown,
  Edit3,
  Trash2,
  ShieldCheck,
  Building2,
  Check,
  X,
  Info,
  CheckCircle2,
  Settings,
  FolderPlus,
  Award,
  AlertCircle,
  Building
} from 'lucide-react';

export interface CategoryNode {
  id: string;
  label: string;
  code: string;
  resourceCount: number;
  status: 'active' | 'disabled';
  description: string;
  authorizedDept?: string; // 单一授权业务部门
  updatedAt: string;
  children?: CategoryNode[];
}

export interface DepartmentItem {
  id: string;
  name: string;
  code: string;
  group: '综合与注册类' | '监督稽查类' | '食品与安全类' | '质量标准类' | '信息服务类';
  isCore?: boolean;
  description?: string;
}

export interface DeptTreeNode {
  id: string;
  name: string;
  code?: string;
  isLeaf?: boolean;
  group?: string;
  isCore?: boolean;
  description?: string;
  children?: DeptTreeNode[];
}

// 18 个业务部门及司局列表
export const DEPARTMENTS: DepartmentItem[] = [
  { id: 'dept-01', name: '登记注册指导处 (企业注册局)', code: 'REG_DIR', group: '综合与注册类', isCore: true, description: '负责市场主体登记注册、开业注销及准入指导' },
  { id: 'dept-02', name: '执法稽查局', code: 'ENFORCE_BUR', group: '监督稽查类', isCore: true, description: '负责拟订市场监管综合执法及稽查办案制度' },
  { id: 'dept-03', name: '反垄断与反不正当竞争局', code: 'ANTI_MONOPOLY', group: '监督稽查类', isCore: false, description: '负责反垄断执法及反不正当竞争监督检查' },
  { id: 'dept-04', name: '网络交易监督管理司', code: 'NET_TRADE', group: '监督稽查类', isCore: true, description: '负责网络商品交易及有关服务行为的监督管理' },
  { id: 'dept-05', name: '广告监督管理司', code: 'AD_MGMT', group: '监督稽查类', isCore: false, description: '负责组织指导广告监督管理与违法广告监测' },
  { id: 'dept-06', name: '质量发展与产品安全监管局', code: 'QUAL_DEV', group: '质量标准类', isCore: true, description: '负责质量强国战略实施与工业产品质量安全监察' },
  { id: 'dept-07', name: '食品安全协调与抽检监管局', code: 'FOOD_SAFETY', group: '食品与安全类', isCore: true, description: '负责组织开展食品安全监督抽检与风险预警处置' },
  { id: 'dept-08', name: '特种设备安全监察局', code: 'SPECIAL_EQUIP', group: '食品与安全类', isCore: false, description: '负责电梯、锅炉及高危特种设备运行监察与安全评估' },
  { id: 'dept-09', name: '信用监督管理司', code: 'CREDIT_SUPER', group: '综合与注册类', isCore: true, description: '负责拟订信用监督管理制度、异常名录与双随机抽查' },
  { id: 'dept-10', name: '价格监督检查和反不正当竞争局', code: 'PRICE_SUPER', group: '监督稽查类', isCore: false, description: '负责价格收费行为合规检查与不正当竞争查处' },
  { id: 'dept-11', name: '标准技术管理司', code: 'STD_TECH', group: '质量标准类', isCore: false, description: '负责国家标准制定管理与标准化技术委员会指导' },
  { id: 'dept-12', name: '计量司', code: 'METROLOGY', group: '质量标准类', isCore: false, description: '负责国家计量基准、器具及量值传递监管' },
  { id: 'dept-13', name: '认证认可监督管理司', code: 'CERT_MGMT', group: '质量标准类', isCore: false, description: '负责统一管理认证认可与合格评定监督管理' },
  { id: 'dept-14', name: '信息中心 (数据共享处)', code: 'INFO_CENTER', group: '信息服务类', isCore: true, description: '负责全系统信息化基础设施建设与跨部门数据共享' },
  { id: 'dept-15', name: '办公厅 (新闻宣传中心)', code: 'OFFICE_MAIN', group: '综合与注册类', isCore: false, description: '负责政务运转、信息公开与新闻发布综合协调' },
  { id: 'dept-16', name: '法规司 (行政复议处)', code: 'LEGAL_AFFAIRS', group: '综合与注册类', isCore: false, description: '负责市场监管法律法规草案拟订与行政复议应诉' },
  { id: 'dept-17', name: '财务司 (预算资产管理处)', code: 'FINANCE_DEPT', group: '综合与注册类', isCore: false, description: '负责机关及直属单位财务预决算与国有资产管理' },
  { id: 'dept-18', name: '人事司 (干部考核处)', code: 'HR_DEPT', group: '综合与注册类', isCore: false, description: '负责机构编制、干部任免与人才队伍建设' }
];

// 构建业务部门单选树结构 (层次化组织机构树)
export const DEPARTMENT_TREE: DeptTreeNode[] = [
  {
    id: 'samr-root',
    name: '国家市场监督管理总局',
    code: 'SAMR-ORG',
    children: [
      {
        id: 'grp-1',
        name: '综合管理与注册登记系',
        children: [
          { id: 'dept-01', name: '登记注册指导处 (企业注册局)', code: 'REG_DIR', isLeaf: true, group: '综合与注册类', isCore: true, description: '负责市场主体登记注册、开业注销及准入指导' },
          { id: 'dept-09', name: '信用监督管理司', code: 'CREDIT_SUPER', isLeaf: true, group: '综合与注册类', isCore: true, description: '负责拟订信用监督管理制度、异常名录与双随机抽查' },
          { id: 'dept-15', name: '办公厅 (新闻宣传中心)', code: 'OFFICE_MAIN', isLeaf: true, group: '综合与注册类', isCore: false, description: '负责政务运转、信息公开与新闻发布综合协调' },
          { id: 'dept-16', name: '法规司 (行政复议处)', code: 'LEGAL_AFFAIRS', isLeaf: true, group: '综合与注册类', isCore: false, description: '负责市场监管法律法规草案拟订与行政复议应诉' },
          { id: 'dept-17', name: '财务司 (预算资产管理处)', code: 'FINANCE_DEPT', isLeaf: true, group: '综合与注册类', isCore: false, description: '负责机关及直属单位财务预决算与国有资产管理' },
          { id: 'dept-18', name: '人事司 (干部考核处)', code: 'HR_DEPT', isLeaf: true, group: '综合与注册类', isCore: false, description: '负责机构编制、干部任免与人才队伍建设' }
        ]
      },
      {
        id: 'grp-2',
        name: '监督检查与执法稽查系',
        children: [
          { id: 'dept-02', name: '执法稽查局', code: 'ENFORCE_BUR', isLeaf: true, group: '监督稽查类', isCore: true, description: '负责拟订市场监管综合执法及稽查办案制度' },
          { id: 'dept-03', name: '反垄断与反不正当竞争局', code: 'ANTI_MONOPOLY', isLeaf: true, group: '监督稽查类', isCore: false, description: '负责反垄断执法及反不正当竞争监督检查' },
          { id: 'dept-04', name: '网络交易监督管理司', code: 'NET_TRADE', isLeaf: true, group: '监督稽查类', isCore: true, description: '负责网络商品交易及有关服务行为的监督管理' },
          { id: 'dept-05', name: '广告监督管理司', code: 'AD_MGMT', isLeaf: true, group: '监督稽查类', isCore: false, description: '负责组织指导广告监督管理与违法广告监测' },
          { id: 'dept-10', name: '价格监督检查和反不正当竞争局', code: 'PRICE_SUPER', isLeaf: true, group: '监督稽查类', isCore: false, description: '负责价格收费行为合规检查与不正当竞争查处' }
        ]
      },
      {
        id: 'grp-3',
        name: '食品与高危安全监察系',
        children: [
          { id: 'dept-07', name: '食品安全协调与抽检监管局', code: 'FOOD_SAFETY', isLeaf: true, group: '食品与安全类', isCore: true, description: '负责组织开展食品安全监督抽检与风险预警处置' },
          { id: 'dept-08', name: '特种设备安全监察局', code: 'SPECIAL_EQUIP', isLeaf: true, group: '食品与安全类', isCore: false, description: '负责电梯、锅炉及高危特种设备运行监察与安全评估' }
        ]
      },
      {
        id: 'grp-4',
        name: '质量发展与标准化计量系',
        children: [
          { id: 'dept-06', name: '质量发展与产品安全监管局', code: 'QUAL_DEV', isLeaf: true, group: '质量标准类', isCore: true, description: '负责质量强国战略实施与工业产品质量安全监察' },
          { id: 'dept-11', name: '标准技术管理司', code: 'STD_TECH', isLeaf: true, group: '质量标准类', isCore: false, description: '负责国家标准制定管理与标准化技术委员会指导' },
          { id: 'dept-12', name: '计量司', code: 'METROLOGY', isLeaf: true, group: '质量标准类', isCore: false, description: '负责国家计量基准、器具及量值传递监管' },
          { id: 'dept-13', name: '认证认可监督管理司', code: 'CERT_MGMT', isLeaf: true, group: '质量标准类', isCore: false, description: '负责统一管理认证认可与合格评定监督管理' }
        ]
      },
      {
        id: 'grp-5',
        name: '数字与信息化支撑系',
        children: [
          { id: 'dept-14', name: '信息中心 (数据共享处)', code: 'INFO_CENTER', isLeaf: true, group: '信息服务类', isCore: true, description: '负责全系统信息化基础设施建设与跨部门数据共享' }
        ]
      }
    ]
  }
];

export const DEPT_GROUPS = ['全部司局', '核心司局', '综合与注册类', '监督稽查类', '食品与安全类', '质量标准类', '信息服务类'] as const;

// 统一整合单套分类树数据（所有分类在一套树中集中维护）
export const INITIAL_UNIFIED_CATEGORY_TREE: CategoryNode[] = [
  {
    id: 'cat_theme_root',
    label: '主题分类',
    code: 'CAT-THEME-ROOT',
    resourceCount: 83,
    status: 'active',
    description: '综合人口、法人、网络交易及食品与特种设备安全主题等面向跨部门应用的数据资源分类',
    authorizedDept: '信息中心 (数据共享处)',
    updatedAt: '2026-08-01',
    children: [
      {
        id: 'sub_pop',
        label: '全民人口主题',
        code: 'SUB-POP-01',
        resourceCount: 15,
        status: 'active',
        description: '全域人口基础身份、户籍变化及跨部门公共服务关联主题',
        authorizedDept: '信息中心 (数据共享处)',
        updatedAt: '2026-08-01',
        children: [
          {
            id: 'sub_pop_1',
            label: '人口基本身份核验',
            code: 'SUB-POP-01-01',
            resourceCount: 8,
            status: 'active',
            description: '居民身份、姓名、性别及户籍所在地匹配数据',
            authorizedDept: '信息中心 (数据共享处)',
            updatedAt: '2026-08-02'
          },
          {
            id: 'sub_pop_2',
            label: '个体工商户从业人员',
            code: 'SUB-POP-01-02',
            resourceCount: 7,
            status: 'active',
            description: '个体经营者个人信息及执业备案历史',
            authorizedDept: '登记注册指导处 (企业注册局)',
            updatedAt: '2026-08-02'
          }
        ]
      },
      {
        id: 'sub_corp',
        label: '法人单位主题',
        code: 'SUB-CORP-02',
        resourceCount: 28,
        status: 'active',
        description: '各类市场主体登记注册、许可资质、年报履约与信用记录全景',
        authorizedDept: '登记注册指导处 (企业注册局)',
        updatedAt: '2026-08-03',
        children: [
          {
            id: 'sub_corp_1',
            label: '市场主体登记注册',
            code: 'SUB-CORP-02-01',
            resourceCount: 14,
            status: 'active',
            description: '统一社会信用代码、开业、变更、注销及执照明细',
            authorizedDept: '登记注册指导处 (企业注册局)',
            updatedAt: '2026-08-03'
          },
          {
            id: 'sub_corp_2',
            label: '企业信用与合规风控',
            code: 'SUB-CORP-02-02',
            resourceCount: 8,
            status: 'active',
            description: '经营异常名录、严重违法失信名单及行政处罚公示',
            authorizedDept: '信用监督管理司',
            updatedAt: '2026-08-04'
          },
          {
            id: 'sub_corp_3',
            label: '网络交易平台经营者',
            code: 'SUB-CORP-02-03',
            resourceCount: 6,
            status: 'active',
            description: '电子商务平台主体资质、网店备案及网售商品监控',
            authorizedDept: '网络交易监督管理司',
            updatedAt: '2026-08-04'
          }
        ]
      },
      {
        id: 'sub_net',
        label: '网络交易与电商监管主题',
        code: 'SUB-NET-03',
        resourceCount: 18,
        status: 'active',
        description: '网络市场监测、网售产品质量抽检与网络交易合规监督',
        authorizedDept: '网络交易监督管理司',
        updatedAt: '2026-08-05',
        children: [
          {
            id: 'sub_net_1',
            label: '网络交易行为监测',
            code: 'SUB-NET-03-01',
            resourceCount: 10,
            status: 'active',
            description: '网店监测线索、违法广告截获与网络促销合规审查',
            authorizedDept: '网络交易监督管理司',
            updatedAt: '2026-08-05'
          },
          {
            id: 'sub_net_2',
            label: '互联网广告监测',
            code: 'SUB-NET-03-02',
            resourceCount: 8,
            status: 'active',
            description: '导向违法及虚假广告监测数据、违规广告处置台账',
            authorizedDept: '广告监督管理司',
            updatedAt: '2026-08-05'
          }
        ]
      },
      {
        id: 'sub_safety',
        label: '食品与特种设备安全主题',
        code: 'SUB-SAFE-04',
        resourceCount: 22,
        status: 'active',
        description: '食品生产经营许可、抽检不合格处置及特种设备运行监控',
        authorizedDept: '食品安全协调与抽检监管局',
        updatedAt: '2026-08-06',
        children: [
          {
            id: 'sub_safe_1',
            label: '食品安全抽检与风险预警',
            code: 'SUB-SAFE-04-01',
            resourceCount: 12,
            status: 'active',
            description: '各类食品例行抽检、专项抽检结果及核查处置明细',
            authorizedDept: '食品安全协调与抽检监管局',
            updatedAt: '2026-08-06'
          },
          {
            id: 'sub_safe_2',
            label: '电梯与高危特种设备运行监察',
            code: 'SUB-SAFE-04-02',
            resourceCount: 10,
            status: 'active',
            description: '电梯、压力容器及起重机械定期检验与隐患排查',
            authorizedDept: '特种设备安全监察局',
            updatedAt: '2026-08-06'
          }
        ]
      }
    ]
  },
  {
    id: 'cat_base_root',
    label: '基础分类',
    code: 'CAT-BASE-ROOT',
    resourceCount: 52,
    status: 'active',
    description: '国家统一规划的人口库、法人主数据库及电子证照等基础资源分类',
    authorizedDept: '登记注册指导处 (企业注册局)',
    updatedAt: '2026-08-01',
    children: [
      {
        id: 'base_pop',
        label: '人口基础库分类',
        code: 'BASE-POP-TREE',
        resourceCount: 12,
        status: 'active',
        description: '国家统一规划人口主数据基准节点',
        authorizedDept: '信息中心 (数据共享处)',
        updatedAt: '2026-08-01'
      },
      {
        id: 'base_corp',
        label: '法人主数据基础库分类',
        code: 'BASE-CORP-TREE',
        resourceCount: 24,
        status: 'active',
        description: '国家法人库标准节点分类与代码归集',
        authorizedDept: '登记注册指导处 (企业注册局)',
        updatedAt: '2026-08-02'
      },
      {
        id: 'base_license',
        label: '电子证照基础库分类',
        code: 'BASE-LIC-TREE',
        resourceCount: 16,
        status: 'active',
        description: '电子营业执照及各类行政许可证明文件汇聚分类',
        authorizedDept: '登记注册指导处 (企业注册局)',
        updatedAt: '2026-08-03'
      }
    ]
  },
  {
    id: 'cat_dept_root',
    label: '部门分类',
    code: 'CAT-DEPT-ROOT',
    resourceCount: 65,
    status: 'active',
    description: '按总局各业务司局职责范围与业务归口划分的部门分类树',
    authorizedDept: '登记注册指导处 (企业注册局)',
    updatedAt: '2026-08-01',
    children: [
      {
        id: 'dept_samr',
        label: '市场监督管理部门分类体系',
        code: 'DEPT-SAMR-MAIN',
        resourceCount: 65,
        status: 'active',
        description: '按总局各业务司局职责范围划分的内部数据资源归口树',
        authorizedDept: '登记注册指导处 (企业注册局)',
        updatedAt: '2026-08-01',
        children: [
          {
            id: 'dept_node_reg',
            label: '登记注册局业务分类',
            code: 'DEPT-REG-01',
            resourceCount: 16,
            status: 'active',
            description: '负责市场主体登记注册、开业注销及准入准营指导',
            authorizedDept: '登记注册指导处 (企业注册局)',
            updatedAt: '2026-08-01'
          },
          {
            id: 'dept_node_net',
            label: '网监司业务分类',
            code: 'DEPT-NET-02',
            resourceCount: 12,
            status: 'active',
            description: '负责网络商品交易及有关服务行为的监督管理',
            authorizedDept: '网络交易监督管理司',
            updatedAt: '2026-08-01'
          },
          {
            id: 'dept_node_food',
            label: '食品抽检局业务分类',
            code: 'DEPT-FOOD-03',
            resourceCount: 15,
            status: 'active',
            description: '负责组织开展食品安全监督抽检与核查处置',
            authorizedDept: '食品安全协调与抽检监管局',
            updatedAt: '2026-08-01'
          }
        ]
      }
    ]
  },
  {
    id: 'cat_topic_root',
    label: '专题分类',
    code: 'CAT-TOPIC-ROOT',
    resourceCount: 38,
    status: 'active',
    description: '针对深化改革、营商环境、双随机抽查与信用风险管控等专项治理构建的分类树',
    authorizedDept: '信用监督管理司',
    updatedAt: '2026-08-02',
    children: [
      {
        id: 'topic_biz',
        label: '优化营商环境专题',
        code: 'TOPIC-BIZ-ENV',
        resourceCount: 20,
        status: 'active',
        description: '开办企业便利化、证照分离改革与跨省通办数据主题',
        authorizedDept: '登记注册指导处 (企业注册局)',
        updatedAt: '2026-08-02'
      },
      {
        id: 'topic_credit',
        label: '信用赋能与双随机监管专题',
        code: 'TOPIC-CREDIT-CHECK',
        resourceCount: 18,
        status: 'active',
        description: '部门联合双随机一公开抽查及信用风险分类监管',
        authorizedDept: '信用监督管理司',
        updatedAt: '2026-08-03'
      }
    ]
  }
];

export const CategoryManagementView: React.FC = () => {
  // Master Category Tree State (统一单套分类树)
  const [categoryTree, setCategoryTree] = useState<CategoryNode[]>(INITIAL_UNIFIED_CATEGORY_TREE);
  
  // Search & Filter for Left Tree
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAuthStatus, setFilterAuthStatus] = useState<'all' | 'authorized' | 'unauthorized'>('all');

  // Currently Selected Node for Right Panel
  const [selectedNodeId, setSelectedNodeId] = useState<string>('sub_corp');
  
  // Right Panel Sub-tab ('department_auth' vs 'metadata')
  const [activePanelTab, setActivePanelTab] = useState<'department_auth' | 'metadata'>('department_auth');

  // Expanded Tree Nodes
  const [expandedNodeIds, setExpandedNodeIds] = useState<string[]>([
    'cat_theme_root', 'cat_base_root', 'cat_dept_root', 'cat_topic_root',
    'sub_pop', 'sub_corp', 'sub_net', 'sub_safety', 'dept_samr'
  ]);

  // Department Tree Expanded Node IDs
  const [expandedDeptTreeIds, setExpandedDeptTreeIds] = useState<string[]>(['samr-root', 'grp-1', 'grp-2', 'grp-3', 'grp-4', 'grp-5']);

  // Modals State
  const [isAddNodeModalOpen, setIsAddNodeModalOpen] = useState(false);
  const [isEditNodeModalOpen, setIsEditNodeModalOpen] = useState(false);

  // New / Edit Node Form State
  const [nodeFormData, setNodeFormData] = useState({
    parentId: '',
    label: '',
    code: '',
    description: '',
    status: 'active' as 'active' | 'disabled'
  });

  // Department Auth Draft State for Selected Node (Single Department Selection)
  const [draftAuthDept, setDraftAuthDept] = useState<string>('');
  const [cascadeToChildren, setCascadeToChildren] = useState<boolean>(true);

  // Department Search & Group Filter State
  const [deptSearchText, setDeptSearchText] = useState('');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Helper to find node recursively
  const findNodeRecursive = (nodes: CategoryNode[], targetId: string): CategoryNode | null => {
    for (const node of nodes) {
      if (node.id === targetId) return node;
      if (node.children) {
        const found = findNodeRecursive(node.children, targetId);
        if (found) return found;
      }
    }
    return null;
  };

  // Currently selected Category Node
  const selectedNode = findNodeRecursive(categoryTree, selectedNodeId) || categoryTree[0] || null;

  // Sync draft auth when selecting a new node
  React.useEffect(() => {
    if (selectedNode) {
      setDraftAuthDept(selectedNode.authorizedDept || '');
    }
  }, [selectedNodeId]);

  // Toggle node expand
  const toggleExpandNode = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodeIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Toggle department tree expand
  const toggleExpandDeptTree = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedDeptTreeIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Handle Save Department Authorization (Single Department)
  const handleSaveDepartmentAuth = () => {
    if (!selectedNode) return;

    const updateNodeAuth = (nodes: CategoryNode[]): CategoryNode[] => {
      return nodes.map(node => {
        if (node.id === selectedNode.id) {
          const updatedNode = {
            ...node,
            authorizedDept: draftAuthDept,
            updatedAt: new Date().toISOString().slice(0, 10)
          };

          // If cascade requested, update children too
          if (cascadeToChildren && node.children) {
            const cascadeChildren = (children: CategoryNode[]): CategoryNode[] => {
              return children.map(child => ({
                ...child,
                authorizedDept: draftAuthDept,
                updatedAt: new Date().toISOString().slice(0, 10),
                children: child.children ? cascadeChildren(child.children) : undefined
              }));
            };
            updatedNode.children = cascadeChildren(node.children);
          }

          return updatedNode;
        }

        if (node.children) {
          return { ...node, children: updateNodeAuth(node.children) };
        }
        return node;
      });
    };

    setCategoryTree(prev => updateNodeAuth(prev));

    if (draftAuthDept) {
      showToast(`已成功将分类【${selectedNode.label}】授权至部门：${draftAuthDept}`);
    } else {
      showToast(`已取消分类【${selectedNode.label}】的部门授权`);
    }
  };

  // Handle Add New Category Node Submit
  const handleAddNodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeFormData.label.trim()) return;

    const newNode: CategoryNode = {
      id: `node-${Date.now()}`,
      label: nodeFormData.label.trim(),
      code: nodeFormData.code.trim() || `CAT-${Math.floor(1000 + Math.random() * 9000)}`,
      resourceCount: 0,
      status: nodeFormData.status,
      description: nodeFormData.description.trim() || '无详细描述',
      authorizedDept: '',
      updatedAt: new Date().toISOString().slice(0, 10)
    };

    if (!nodeFormData.parentId) {
      // Add as root node
      setCategoryTree(prev => [...prev, newNode]);
    } else {
      // Add as child node
      const addChildToParent = (nodes: CategoryNode[]): CategoryNode[] => {
        return nodes.map(n => {
          if (n.id === nodeFormData.parentId) {
            return {
              ...n,
              children: [...(n.children || []), newNode]
            };
          }
          if (n.children) {
            return { ...n, children: addChildToParent(n.children) };
          }
          return n;
        });
      };

      setCategoryTree(prev => addChildToParent(prev));

      // Ensure parent is expanded
      if (!expandedNodeIds.includes(nodeFormData.parentId)) {
        setExpandedNodeIds(prev => [...prev, nodeFormData.parentId]);
      }
    }

    setSelectedNodeId(newNode.id);
    setIsAddNodeModalOpen(false);
    setNodeFormData({ parentId: '', label: '', code: '', description: '', status: 'active' });
    showToast(`新分类节点【${newNode.label}】创建成功！`);
  };

  // Handle Delete Node
  const handleDeleteNode = (nodeId: string, nodeName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`确定要删除分类节点【${nodeName}】吗？删除后其关联资源将取消挂载。`)) {
      const deleteRecursive = (nodes: CategoryNode[]): CategoryNode[] => {
        return nodes
          .filter(n => n.id !== nodeId)
          .map(n => ({
            ...n,
            children: n.children ? deleteRecursive(n.children) : undefined
          }));
      };

      setCategoryTree(prev => deleteRecursive(prev));
      showToast(`已删除分类节点【${nodeName}】`);
    }
  };

  // Recursive Tree Node Renderer for Unified Category Tree (Left Panel)
  const renderTreeNode = (node: CategoryNode, depth = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodeIds.includes(node.id);
    const isSelected = selectedNodeId === node.id;

    // Filter check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matches = node.label.toLowerCase().includes(q) || node.code.toLowerCase().includes(q);
      
      const checkChildMatches = (n: CategoryNode): boolean => {
        if (n.label.toLowerCase().includes(q) || n.code.toLowerCase().includes(q)) return true;
        return n.children ? n.children.some(checkChildMatches) : false;
      };

      if (!matches && (!hasChildren || !node.children!.some(checkChildMatches))) {
        return null;
      }
    }

    if (filterAuthStatus === 'authorized' && !node.authorizedDept) return null;
    if (filterAuthStatus === 'unauthorized' && node.authorizedDept) return null;

    return (
      <div key={node.id} className="select-none">
        <div
          onClick={() => setSelectedNodeId(node.id)}
          className={`flex items-center justify-between py-2 px-2.5 rounded-xl cursor-pointer transition-all border text-xs group ${
            isSelected
              ? 'bg-indigo-50/90 border-indigo-200 text-indigo-950 font-bold shadow-2xs'
              : 'border-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
          }`}
          style={{ paddingLeft: `${depth * 18 + 10}px` }}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {hasChildren ? (
              <button
                onClick={(e) => toggleExpandNode(node.id, e)}
                className="p-0.5 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 shrink-0"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-indigo-600" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            ) : (
              <span className="w-3.5 shrink-0" />
            )}

            <span className={`p-1 rounded shrink-0 ${isSelected ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
              {hasChildren ? <FolderTree className="w-3.5 h-3.5" /> : <Layers className="w-3.5 h-3.5" />}
            </span>

            <div className="flex flex-col min-w-0 flex-1">
              <div className="flex items-center gap-1.5 truncate">
                <span className="truncate">{node.label}</span>
                {node.status === 'disabled' && (
                  <span className="text-[9px] bg-slate-200 text-slate-600 px-1 rounded">已停用</span>
                )}
              </div>
              <span className="text-[10px] font-mono text-slate-400 font-normal truncate">
                {node.code}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-2">
            {/* Authorized Dept Badge (Single Department) */}
            {node.authorizedDept ? (
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold flex items-center gap-1 max-w-[140px] truncate" title={node.authorizedDept}>
                <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="truncate">{node.authorizedDept.split(' ')[0]}</span>
              </span>
            ) : (
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-500 border border-slate-200">
                未授权部门
              </span>
            )}

            {/* Quick Action Buttons on Hover */}
            <div className="hidden group-hover:flex items-center gap-0.5">
              <button
                title="添加子分类"
                onClick={(e) => {
                  e.stopPropagation();
                  setNodeFormData({ parentId: node.id, label: '', code: '', description: '', status: 'active' });
                  setIsAddNodeModalOpen(true);
                }}
                className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-slate-200/70"
              >
                <Plus className="w-3 h-3" />
              </button>

              <button
                title="删除节点"
                onClick={(e) => handleDeleteNode(node.id, node.label, e)}
                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Children Render */}
        {hasChildren && isExpanded && (
          <div className="mt-0.5 space-y-0.5">
            {node.children!.map(child => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  // Single-Select Department Tree Recursive Renderer (单选部门树)
  const renderSingleSelectDeptTreeNode = (node: DeptTreeNode, depth = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedDeptTreeIds.includes(node.id) || !!deptSearchText.trim();
    const isLeaf = node.isLeaf;
    const isSelected = isLeaf && draftAuthDept === node.name;

    // Filter logic for search text
    if (deptSearchText.trim()) {
      const q = deptSearchText.toLowerCase();
      const nodeMatches = node.name.toLowerCase().includes(q) || (node.code && node.code.toLowerCase().includes(q));
      
      const checkChildMatches = (n: DeptTreeNode): boolean => {
        if (n.name.toLowerCase().includes(q) || (n.code && n.code.toLowerCase().includes(q))) return true;
        return n.children ? n.children.some(checkChildMatches) : false;
      };

      if (!nodeMatches && (!hasChildren || !node.children!.some(checkChildMatches))) {
        return null;
      }
    }

    return (
      <div key={node.id} className="select-none">
        <div
          onClick={() => {
            if (isLeaf) {
              setDraftAuthDept(node.name);
            } else if (hasChildren) {
              setExpandedDeptTreeIds(prev =>
                prev.includes(node.id) ? prev.filter(i => i !== node.id) : [...prev, node.id]
              );
            }
          }}
          className={`flex items-center justify-between py-2 px-2.5 rounded-xl cursor-pointer transition-all border text-xs group ${
            isSelected
              ? 'bg-indigo-50 border-indigo-400 text-indigo-950 font-bold shadow-2xs'
              : isLeaf
              ? 'border-slate-200/80 bg-white hover:border-indigo-200 hover:bg-slate-50 text-slate-800'
              : 'border-transparent bg-slate-100/70 hover:bg-slate-200/80 text-slate-900 font-bold'
          }`}
          style={{ paddingLeft: `${depth * 18 + 10}px` }}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {hasChildren ? (
              <button
                onClick={(e) => toggleExpandDeptTree(node.id, e)}
                className="p-0.5 hover:bg-slate-300/60 rounded text-slate-500 shrink-0"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-indigo-600" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            ) : (
              <span className="w-3.5 shrink-0" />
            )}

            {/* Icon depending on leaf department vs branch node */}
            <span className={`p-1 rounded shrink-0 ${
              isLeaf 
                ? isSelected ? 'text-indigo-600 bg-indigo-100' : 'text-slate-400' 
                : 'text-indigo-700 bg-indigo-50'
            }`}>
              {isLeaf ? <Building2 className="w-3.5 h-3.5" /> : <Building className="w-4 h-4" />}
            </span>

            <div className="flex flex-col min-w-0 flex-1">
              <div className="flex items-center gap-2 truncate">
                <span className={`truncate ${isLeaf ? 'font-semibold' : 'font-bold text-slate-900'}`}>
                  {node.name}
                </span>
                {node.isCore && (
                  <span className="text-[9px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-1 rounded shrink-0">
                    核心司局
                  </span>
                )}
              </div>
              {node.code && (
                <span className="text-[10px] font-mono text-slate-400 font-normal truncate">
                  {node.code} {node.group ? `· ${node.group}` : ''}
                </span>
              )}
            </div>
          </div>

          {/* Radio Button Selector for Leaf Departments */}
          {isLeaf && (
            <div className="flex items-center gap-2 shrink-0 ml-2">
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white group-hover:border-slate-400'
              }`}>
                {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
              </div>
              <span className={`text-[11px] font-medium ${isSelected ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}>
                {isSelected ? '已单选' : '选择'}
              </span>
            </div>
          )}
        </div>

        {/* Render Children */}
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {node.children!.map(child => renderSingleSelectDeptTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  // Find department object by name
  const currentDeptObj = DEPARTMENTS.find(d => d.name === draftAuthDept);

  return (
    <div className="space-y-4 select-none pb-8">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER BANNER FOR CATEGORY MANAGEMENT */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">分类树统一维护与业务部门授权</h2>
              <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                全分类统一树管理
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                部门单选树授权
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              集中维护统一分类体系树架构，通过组织机构单选树快速定位并分配归口主责业务部门。
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
          <button
            onClick={() => {
              setNodeFormData({ parentId: '', label: '', code: '', description: '', status: 'active' });
              setIsAddNodeModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs active:scale-[0.98]"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>新增分类根节点</span>
          </button>
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE: LEFT TREE (5 COLS) + RIGHT AUTHORIZATION (7 COLS) */}
      <div className="grid grid-cols-12 gap-4 items-start">
        
        {/* LEFT PANEL: TAXONOMY TREE HIERARCHY MANAGER (5 COLS) */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col min-h-[620px]">
          
          {/* Header & Search */}
          <div className="p-3.5 bg-slate-50/80 border-b border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  全量分类树架构
                </h3>
              </div>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    const allIds: string[] = [];
                    const collectIds = (nodes: CategoryNode[]) => {
                      nodes.forEach(n => {
                        allIds.push(n.id);
                        if (n.children) collectIds(n.children);
                      });
                    };
                    collectIds(categoryTree);
                    setExpandedNodeIds(allIds);
                  }}
                  className="text-[10px] px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 font-medium"
                >
                  展开全部
                </button>
                <button
                  onClick={() => setExpandedNodeIds([])}
                  className="text-[10px] px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 font-medium"
                >
                  折叠
                </button>
              </div>
            </div>

            {/* Search Input & Auth Status Filter */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="检索全量分类节点名称或编码..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
                />
              </div>

              <select
                value={filterAuthStatus}
                onChange={(e) => setFilterAuthStatus(e.target.value as any)}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-indigo-500 font-medium"
              >
                <option value="all">全部状态</option>
                <option value="authorized">已授权部门</option>
                <option value="unauthorized">未授权部门</option>
              </select>
            </div>
          </div>

          {/* Tree Node List Body */}
          <div className="p-3 flex-1 overflow-y-auto max-h-[580px] space-y-1">
            {categoryTree.length === 0 ? (
              <div className="py-16 text-center space-y-2 text-slate-400">
                <Info className="w-8 h-8 mx-auto text-slate-300" />
                <p className="text-xs font-bold text-slate-600">分类树中暂无节点</p>
                <p className="text-[11px]">点击右上角【新增分类根节点】开始构建分类树</p>
              </div>
            ) : (
              categoryTree.map(node => renderTreeNode(node))
            )}
          </div>

          {/* Footer Tree Summary Bar */}
          <div className="p-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>选定节点: {selectedNode ? selectedNode.label : '未选择'}</span>
            <span className="text-indigo-600 font-semibold">
              编目挂接中: {selectedNode ? selectedNode.resourceCount : 0} 项
            </span>
          </div>
        </div>

        {/* RIGHT PANEL: SELECTED NODE DETAIL & DEPARTMENT AUTHORIZATION MANAGER (7 COLS) */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5 space-y-5 min-h-[620px]">
          {selectedNode ? (
            <>
              {/* Selected Node Header Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                      <FolderTree className="w-4 h-4" />
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{selectedNode.label}</h3>
                    <span className="text-xs font-mono text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                      {selectedNode.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 pl-8">{selectedNode.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setNodeFormData({
                        parentId: '',
                        label: selectedNode.label,
                        code: selectedNode.code,
                        description: selectedNode.description,
                        status: selectedNode.status
                      });
                      setIsEditNodeModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                    <span>编辑节点</span>
                  </button>
                </div>
              </div>

              {/* Right Panel Sub-tab Toggle */}
              <div className="flex items-center gap-3 border-b border-slate-200/80 pb-2">
                <button
                  onClick={() => setActivePanelTab('department_auth')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activePanelTab === 'department_auth'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>业务部门授权 (部门单选树)</span>
                  {draftAuthDept && (
                    <span className="px-2 py-0.2 rounded-full text-[10px] bg-white/20 font-mono">
                      已选择
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActivePanelTab('metadata')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activePanelTab === 'metadata'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>节点元数据与编目约束</span>
                </button>
              </div>

              {/* SUB-TAB 1: SINGLE-DEPARTMENT AUTHORIZATION VIA DEPARTMENT SINGLE-SELECT TREE */}
              {activePanelTab === 'department_auth' && (
                <div className="space-y-4">
                  {/* Single Auth Explanation */}
                  <div className="p-3 bg-indigo-50/80 border border-indigo-100 rounded-xl flex items-start gap-3 text-xs text-indigo-900">
                    <Building2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 flex-1">
                      <div className="font-bold">部门单选树授权</div>
                      <p className="text-[11px] text-indigo-800">
                        在下方组织机构树中点击单选框，为分类节点【{selectedNode.label}】分配唯一的归口主责业务部门。
                      </p>
                    </div>
                  </div>

                  {/* CURRENTLY AUTHORIZED DEPARTMENT DISPLAY */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-indigo-600" />
                        <span>当前已选归口业务部门:</span>
                      </span>

                      {draftAuthDept && (
                        <button
                          onClick={() => setDraftAuthDept('')}
                          className="text-[11px] font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>清空当前选中</span>
                        </button>
                      )}
                    </div>

                    {draftAuthDept ? (
                      <div className="p-3.5 rounded-xl bg-white border border-indigo-200 shadow-2xs flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="p-1 rounded bg-indigo-100 text-indigo-700">
                              <Building2 className="w-4 h-4" />
                            </span>
                            <span className="font-bold text-sm text-slate-900">{draftAuthDept}</span>
                            {currentDeptObj?.group && (
                              <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                                {currentDeptObj.group}
                              </span>
                            )}
                          </div>
                          {currentDeptObj?.description && (
                            <p className="text-xs text-slate-500 pl-7">{currentDeptObj.description}</p>
                          )}
                        </div>

                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold shrink-0 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                          <span>主责部门</span>
                        </span>
                      </div>
                    ) : (
                      <div className="py-5 text-center border-2 border-dashed border-slate-200 rounded-xl bg-white space-y-1.5">
                        <AlertCircle className="w-5 h-5 text-amber-500 mx-auto" />
                        <p className="text-xs font-bold text-slate-700">尚未选择授权业务部门</p>
                        <p className="text-[11px] text-slate-400">请展开下方部门单选树勾选具体司局</p>
                      </div>
                    )}

                    {/* Cascade Checkbox Option */}
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                        <input
                          type="checkbox"
                          checked={cascadeToChildren}
                          onChange={(e) => setCascadeToChildren(e.target.checked)}
                          className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                        />
                        <span>级联授权至下级所有子分类</span>
                      </label>
                    </div>
                  </div>

                  {/* DEPARTMENT SINGLE-SELECT TREE SECTION */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 flex items-center gap-1.5">
                        <FolderTree className="w-4 h-4 text-indigo-600" />
                        <span>部门组织单选树</span>
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const collectAllDeptIds = (nodes: DeptTreeNode[]): string[] => {
                              let ids: string[] = [];
                              nodes.forEach(n => {
                                ids.push(n.id);
                                if (n.children) ids = ids.concat(collectAllDeptIds(n.children));
                              });
                              return ids;
                            };
                            setExpandedDeptTreeIds(collectAllDeptIds(DEPARTMENT_TREE));
                          }}
                          className="text-[10px] px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 hover:text-indigo-600 font-medium"
                        >
                          展开全树
                        </button>
                        <button
                          onClick={() => setExpandedDeptTreeIds([])}
                          className="text-[10px] px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 hover:text-indigo-600 font-medium"
                        >
                          折叠
                        </button>
                      </div>
                    </div>

                    {/* Search Bar for Dept Tree */}
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="快速在单选树中检索部门名称或代码 (例如: 注册局 / 执法局 / 抽检局)..."
                        value={deptSearchText}
                        onChange={(e) => setDeptSearchText(e.target.value)}
                        className="w-full pl-8 pr-8 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
                      />
                      {deptSearchText && (
                        <button
                          onClick={() => setDeptSearchText('')}
                          className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Single-Select Department Tree Container */}
                    <div className="p-3 border border-slate-200/90 rounded-2xl bg-slate-50/50 max-h-[340px] overflow-y-auto space-y-1">
                      {DEPARTMENT_TREE.map(node => renderSingleSelectDeptTreeNode(node))}
                    </div>
                  </div>

                  {/* Save Department Authorization CTA */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-200/80">
                    <span className="text-xs text-slate-500 font-mono">
                      {draftAuthDept ? `已单选: ${draftAuthDept.split(' ')[0]}` : '尚未勾选部门'}
                    </span>

                    <button
                      onClick={handleSaveDepartmentAuth}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-indigo-200 active:scale-[0.98]"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>确认授权并保存</span>
                    </button>
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: NODE METADATA & BOUND CATALOG PREVIEW */}
              {activePanelTab === 'metadata' && (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                      <span className="text-slate-400 text-[11px]">分类名称</span>
                      <p className="font-bold text-slate-800">{selectedNode.label}</p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                      <span className="text-slate-400 text-[11px]">节点状态</span>
                      <p className="font-bold text-slate-800 flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${selectedNode.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        <span>{selectedNode.status === 'active' ? '启用中' : '已停用'}</span>
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                      <span className="text-slate-400 text-[11px]">分类编码</span>
                      <p className="font-bold text-indigo-600 font-mono">{selectedNode.code}</p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                      <span className="text-slate-400 text-[11px]">挂接目录资源数</span>
                      <p className="font-bold text-slate-800 font-mono">{selectedNode.resourceCount} 项</p>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                    <span className="text-slate-400 text-[11px]">分类编制说明与规则摘要</span>
                    <p className="text-slate-700 leading-relaxed">{selectedNode.description}</p>
                  </div>

                  {/* Active Authorized Department Badge */}
                  <div className="space-y-1.5">
                    <span className="font-bold text-slate-800">已授权主责业务部门:</span>
                    <div>
                      {!selectedNode.authorizedDept ? (
                        <span className="text-slate-400 italic">暂无归口部门</span>
                      ) : (
                        <span className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-800 font-semibold text-[11px] inline-flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{selectedNode.authorizedDept}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="py-24 text-center space-y-3">
              <FolderTree className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">请选择左侧分类树节点</p>
              <p className="text-xs text-slate-400">选择节点后可维护其节点元数据及业务部门授权分配</p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: ADD CATEGORY NODE MODAL */}
      {isAddNodeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderPlus className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold">新增分类节点</h3>
              </div>
              <button
                onClick={() => setIsAddNodeModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddNodeSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">上级节点归属</label>
                <select
                  value={nodeFormData.parentId}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, parentId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-medium text-slate-800"
                >
                  <option value="">(无 - 作为分类体系根节点)</option>
                  {categoryTree.map(n => (
                    <option key={n.id} value={n.id}>{n.label} ({n.code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  分类节点名称 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="例如: 互联网广告与电子商务分类"
                  value={nodeFormData.label}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, label: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">分类编码 (Code)</label>
                <input
                  type="text"
                  placeholder="例如: SUB-NET-03-03"
                  value={nodeFormData.code}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, code: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">分类节点状态</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="nodeStatus"
                      checked={nodeFormData.status === 'active'}
                      onChange={() => setNodeFormData({ ...nodeFormData, status: 'active' })}
                    />
                    <span>启用</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="nodeStatus"
                      checked={nodeFormData.status === 'disabled'}
                      onChange={() => setNodeFormData({ ...nodeFormData, status: 'disabled' })}
                    />
                    <span>停用</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">编制说明与适用范围</label>
                <textarea
                  rows={3}
                  placeholder="输入分类节点包含的数据范畴与编目要求..."
                  value={nodeFormData.description}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, description: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddNodeModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  确认保存节点
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT CATEGORY NODE MODAL */}
      {isEditNodeModalOpen && selectedNode && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold">编辑分类节点【{selectedNode.label}】</h3>
              </div>
              <button
                onClick={() => setIsEditNodeModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const updateNode = (nodes: CategoryNode[]): CategoryNode[] => {
                  return nodes.map(n => {
                    if (n.id === selectedNode.id) {
                      return {
                        ...n,
                        label: nodeFormData.label,
                        code: nodeFormData.code,
                        description: nodeFormData.description,
                        status: nodeFormData.status,
                        updatedAt: new Date().toISOString().slice(0, 10)
                      };
                    }
                    if (n.children) return { ...n, children: updateNode(n.children) };
                    return n;
                  });
                };
                setCategoryTree(prev => updateNode(prev));
                setIsEditNodeModalOpen(false);
                showToast(`节点【${nodeFormData.label}】属性更新成功！`);
              }}
              className="p-5 space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  分类节点名称 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={nodeFormData.label}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, label: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">分类编码 (Code)</label>
                <input
                  type="text"
                  value={nodeFormData.code}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, code: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">编制说明与适用范围</label>
                <textarea
                  rows={3}
                  value={nodeFormData.description}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, description: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditNodeModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  更新节点信息
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
