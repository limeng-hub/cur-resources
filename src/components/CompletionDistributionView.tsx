import React, { useState } from 'react';
import {
  Building2,
  ChevronDown,
  ChevronRight,
  Database,
  Search,
  Filter,
  CheckSquare,
  Square,
  CheckCircle2,
  Check,
  ArrowRight,
  Sparkles,
  GitFork,
  FolderTree,
  RotateCcw,
  Info,
  ShieldCheck,
  Layers,
  Cpu,
  Clock,
  X,
  AlertCircle
} from 'lucide-react';

// Org Node interface for Left Tree
export interface OrgNode {
  id: string;
  name: string;
  code: string;
  taskCount?: number;
  children?: OrgNode[];
}

export interface CollectedTableItem {
  id: string;
  tableName: string;         // 物理表名
  suggestedName: string;     // 自动推测中文名
  systemName: string;        // 来源系统
  dbName: string;            // 数据库名
  dbType: string;            // 数据库类型
  deptName: string;          // 归属主责单位/部门
  candidateDepts?: string[]; // 该系统归属的可能部门/共管部门
  fieldCount: number;        // 字段数
  rowCount: string;          // 记录数
  collectTime: string;       // 采集时间
  healthStatus: 'healthy' | 'warning' | 'unverified';
  status: 'collected_unconfirmed' | 'pending_catalog' | 'cataloged';
  fields: {
    id: string;
    name: string;
    label: string;
    type: string;
    isPk: boolean;
    sensitivity?: string;
  }[];
}

// 14 司局组织机构树数据
const ORG_TREE_DATA: OrgNode[] = [
  {
    id: 'org_root',
    name: '国家市场监督管理总局',
    code: 'ORG-SAMR-000',
    taskCount: 10,
    children: [
      { id: 'org_wljy', name: '网络交易监督管理司', code: 'ORG-SAMR-01', taskCount: 1 },
      { id: 'org_ggjd', name: '广告监督管理司', code: 'ORG-SAMR-02', taskCount: 1 },
      { id: 'org_zlfz', name: '质量发展局', code: 'ORG-SAMR-03', taskCount: 1 },
      { id: 'org_cpzl', name: '产品质量安全监督管理司', code: 'ORG-SAMR-04', taskCount: 0 },
      { id: 'org_spaqxt', name: '食品安全协调司', code: 'ORG-SAMR-05', taskCount: 0 },
      { id: 'org_spscjy', name: '食品生产经营安全监督管理司', code: 'ORG-SAMR-06', taskCount: 1 },
      { id: 'org_cysp', name: '餐饮食品安全监督管理司', code: 'ORG-SAMR-07', taskCount: 1 },
      { id: 'org_tssp', name: '特殊食品安全监督管理司', code: 'ORG-SAMR-08', taskCount: 1 },
      { id: 'org_spcj', name: '食品安全抽检监测司', code: 'ORG-SAMR-09', taskCount: 1 },
      { id: 'org_tzsb', name: '特种设备安全监察局', code: 'ORG-SAMR-10', taskCount: 1 },
      { id: 'org_jl', name: '计量司', code: 'ORG-SAMR-11', taskCount: 1 },
      { id: 'org_bzjs', name: '标准技术管理司', code: 'ORG-SAMR-12', taskCount: 1 },
      { id: 'org_bzcx', name: '标准创新管理司', code: 'ORG-SAMR-13', taskCount: 0 },
      { id: 'org_rzjd', name: '认证监督管理司', code: 'ORG-SAMR-14', taskCount: 1 }
    ]
  }
];

// Mock Collected Data with Candidate Departments
const INITIAL_COLLECTED_TABLES: CollectedTableItem[] = [
  {
    id: 'dist-101',
    tableName: 'tb_online_trade_monitor',
    suggestedName: '网络交易平台经营者与在线交易监测表',
    systemName: '网络交易监管一体化平台',
    dbName: 'db_samr_online_trade',
    dbType: 'PostgreSQL',
    deptName: '网络交易监督管理司',
    candidateDepts: ['网络交易监督管理司', '广告监督管理司', '质量发展局'], // 多部门
    fieldCount: 22,
    rowCount: '1,850,000 条',
    collectTime: '2026-08-09 18:30',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f1', name: 'platform_id', label: '网购平台标识', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f2', name: 'shop_name', label: '网店/网办主体名称', type: 'varchar(200)', isPk: false, sensitivity: '公开' },
      { id: 'f3', name: 'unsc_code', label: '统一社会信用代码', type: 'varchar(18)', isPk: false, sensitivity: '高敏' },
      { id: 'f4', name: 'domain_url', label: '经营网址/APP', type: 'varchar(255)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-102',
    tableName: 'tb_ad_monitor_records',
    suggestedName: '互联网广告监测与违规查处台账',
    systemName: '全国广告监测与数据分析系统',
    dbName: 'db_samr_ad_monitor',
    dbType: 'MySQL 8.0',
    deptName: '广告监督管理司',
    candidateDepts: ['广告监督管理司', '网络交易监督管理司'], // 多部门
    fieldCount: 18,
    rowCount: '640,000 条',
    collectTime: '2026-08-09 17:15',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f11', name: 'ad_id', label: '广告监测条目号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f12', name: 'media_type', label: '媒介类型', type: 'varchar(50)', isPk: false, sensitivity: '公开' },
      { id: 'f13', name: 'illegal_type', label: '涉嫌违规分类', type: 'varchar(100)', isPk: false, sensitivity: '内部' },
      { id: 'f14', name: 'advertiser_name', label: '广告主名称', type: 'varchar(200)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-103',
    tableName: 'tb_quality_development_eval',
    suggestedName: '质量提升与品牌建设评价数据库',
    systemName: '全国质量状况统计分析平台',
    dbName: 'db_samr_quality',
    dbType: 'DM (达梦)',
    deptName: '质量发展局',
    candidateDepts: ['质量发展局'], // 只有主责部门
    fieldCount: 24,
    rowCount: '320,000 条',
    collectTime: '2026-08-09 16:45',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f21', name: 'eval_id', label: '测评编号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f22', name: 'region_code', label: '行政区划代码', type: 'varchar(12)', isPk: false, sensitivity: '公开' },
      { id: 'f23', name: 'quality_score', label: '质量竞争指数', type: 'decimal(10,2)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-104',
    tableName: 'tb_food_prod_license',
    suggestedName: '食品生产许可证与许可主体明细库',
    systemName: '食品生产安全监督管理系统',
    dbName: 'db_samr_food_prod',
    dbType: 'Oracle 19c',
    deptName: '食品生产经营安全监督管理司',
    candidateDepts: ['食品生产经营安全监督管理司', '餐饮食品安全监督管理司', '特殊食品安全监督管理司'], // 多部门
    fieldCount: 26,
    rowCount: '240,000 条',
    collectTime: '2026-08-09 15:20',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f31', name: 'license_no', label: '食品生产许可证编号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f32', name: 'factory_name', label: '生产者名称', type: 'varchar(150)', isPk: false, sensitivity: '公开' },
      { id: 'f33', name: 'food_category', label: '许可食品类别', type: 'varchar(100)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-105',
    tableName: 'tb_catering_food_safety',
    suggestedName: '餐饮服务食品安全监管与明厨亮灶台账',
    systemName: '智慧餐饮安全监管与评估平台',
    dbName: 'db_samr_catering',
    dbType: 'MySQL 8.0',
    deptName: '餐饮食品安全监督管理司',
    candidateDepts: ['餐饮食品安全监督管理司', '食品生产经营安全监督管理司'], // 多部门
    fieldCount: 20,
    rowCount: '890,000 条',
    collectTime: '2026-08-09 14:10',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f41', name: 'unit_id', label: '餐饮单位ID', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f42', name: 'cater_type', label: '餐饮业态类型', type: 'varchar(50)', isPk: false, sensitivity: '公开' },
      { id: 'f43', name: 'quantify_grade', label: '量化分级评级', type: 'varchar(10)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-106',
    tableName: 'tb_special_food_filing',
    suggestedName: '特殊食品备案与监督抽查记录',
    systemName: '保健食品与特医食品备案平台',
    dbName: 'db_samr_special_food',
    dbType: 'PostgreSQL',
    deptName: '特殊食品安全监督管理司',
    candidateDepts: ['特殊食品安全监督管理司'], // 只有主责部门
    fieldCount: 28,
    rowCount: '115,000 条',
    collectTime: '2026-08-09 13:05',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f51', name: 'filing_no', label: '特殊食品备案号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f52', name: 'prod_name', label: '产品通用名称', type: 'varchar(150)', isPk: false, sensitivity: '公开' },
      { id: 'f53', name: 'health_func', label: '保健功能描述', type: 'text', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-107',
    tableName: 'tb_food_sampling_inspect',
    suggestedName: '食品安全抽检监测与不合格处理台账',
    systemName: '食品安全抽检监测系统',
    dbName: 'db_samr_sampling',
    dbType: 'Oracle 19c',
    deptName: '食品安全抽检监测司',
    candidateDepts: ['食品安全抽检监测司', '食品生产经营安全监督管理司', '餐饮食品安全监督管理司'], // 多部门
    fieldCount: 30,
    rowCount: '1,120,000 条',
    collectTime: '2026-08-09 11:40',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f61', name: 'sample_id', label: '抽样单编号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f62', name: 'sample_name', label: '样品名称', type: 'varchar(100)', isPk: false, sensitivity: '公开' },
      { id: 'f63', name: 'test_result', label: '检验结论', type: 'varchar(20)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-108',
    tableName: 'tb_special_equip_register',
    suggestedName: '特种设备使用登记与安全运行监控台账',
    systemName: '特种设备安全监察管理系统',
    dbName: 'db_samr_equip',
    dbType: 'SQL Server',
    deptName: '特种设备安全监察局',
    candidateDepts: ['特种设备安全监察局'], // 只有主责部门
    fieldCount: 25,
    rowCount: '520,000 条',
    collectTime: '2026-08-09 10:15',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f71', name: 'equip_code', label: '特种设备注册代码', type: 'varchar(30)', isPk: true, sensitivity: '公开' },
      { id: 'f72', name: 'equip_type', label: '设备类别名称', type: 'varchar(50)', isPk: false, sensitivity: '公开' },
      { id: 'f73', name: 'next_inspect_date', label: '下次检验日期', type: 'varchar(10)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-109',
    tableName: 'tb_metrology_instruments',
    suggestedName: '计量器具检定与最高计量标准台账',
    systemName: '国家计量业务综合管理平台',
    dbName: 'db_samr_metrology',
    dbType: 'MySQL 8.0',
    deptName: '计量司',
    candidateDepts: ['计量司'], // 只有主责部门
    fieldCount: 22,
    rowCount: '310,000 条',
    collectTime: '2026-08-09 09:30',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f81', name: 'inst_id', label: '器具唯一编码', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f82', name: 'inst_name', label: '计量器具名称', type: 'varchar(100)', isPk: false, sensitivity: '公开' },
      { id: 'f83', name: 'verification_cert', label: '检定证书编号', type: 'varchar(50)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-110',
    tableName: 'tb_national_standards',
    suggestedName: '国家标准与技术规范全文数据库',
    systemName: '国家标准信息公共服务平台',
    dbName: 'db_samr_standards',
    dbType: 'DM (达梦)',
    deptName: '标准技术管理司',
    candidateDepts: ['标准技术管理司', '标准创新管理司'], // 多部门
    fieldCount: 20,
    rowCount: '180,000 条',
    collectTime: '2026-08-09 08:50',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f91', name: 'std_code', label: '标准编号(如GB/T)', type: 'varchar(50)', isPk: true, sensitivity: '公开' },
      { id: 'f92', name: 'std_cn_title', label: '标准中文名称', type: 'varchar(200)', isPk: false, sensitivity: '公开' },
      { id: 'f93', name: 'publish_date', label: '发布日期', type: 'varchar(10)', isPk: false, sensitivity: '公开' }
    ]
  },
  {
    id: 'dist-111',
    tableName: 'tb_cert_qualification_inspect',
    suggestedName: '检验检测机构资质认定与认证证书库',
    systemName: '认证认可与检验检测监管系统',
    dbName: 'db_samr_cert',
    dbType: 'PostgreSQL',
    deptName: '认证监督管理司',
    candidateDepts: ['认证监督管理司'], // 只有主责部门
    fieldCount: 24,
    rowCount: '290,000 条',
    collectTime: '2026-08-08 19:10',
    healthStatus: 'healthy',
    status: 'collected_unconfirmed',
    fields: [
      { id: 'f101', name: 'cert_no', label: '认证/资质证书号', type: 'varchar(32)', isPk: true, sensitivity: '公开' },
      { id: 'f102', name: 'org_name', label: '获证机构名称', type: 'varchar(150)', isPk: false, sensitivity: '公开' },
      { id: 'f103', name: 'scope_desc', label: '认证能力范围', type: 'text', isPk: false, sensitivity: '公开' }
    ]
  }
];

export const CompletionDistributionView: React.FC = () => {
  // Org Tree state
  const [selectedOrgId, setSelectedOrgId] = useState<string>('org_root');
  const [selectedOrgName, setSelectedOrgName] = useState<string>('国家市场监督管理总局');
  const [orgSearchQuery, setOrgSearchQuery] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<string[]>(['org_root']);

  // Tables state
  const [tables, setTables] = useState<CollectedTableItem[]>(INITIAL_COLLECTED_TABLES);
  const [selectedCollectIds, setSelectedCollectIds] = useState<string[]>([]);

  // Search & Filter state for right side
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSysFilter, setSelectedSysFilter] = useState('all');

  // Org Selection Modal state
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const [confirmingTables, setConfirmingTables] = useState<CollectedTableItem[]>([]);
  const [selectedTargetDept, setSelectedTargetDept] = useState<string>('');
  const [showAllDeptsInModal, setShowAllDeptsInModal] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Expand / collapse tree
  const toggleNodeExpand = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodes(prev =>
      prev.includes(nodeId) ? prev.filter(id => id !== nodeId) : [...prev, nodeId]
    );
  };

  // Select org node
  const handleSelectOrgNode = (node: OrgNode) => {
    setSelectedOrgId(node.id);
    setSelectedOrgName(node.name);
  };

  // Filter tables
  const filteredTables = tables.filter(item => {
    if (selectedOrgId !== 'org_root') {
      if (item.deptName !== selectedOrgName) return false;
    }
    if (selectedSysFilter !== 'all' && item.systemName !== selectedSysFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.tableName.toLowerCase().includes(q) ||
        item.suggestedName.toLowerCase().includes(q) ||
        item.deptName.toLowerCase().includes(q) ||
        item.systemName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const unconfirmedTables = filteredTables.filter(t => t.status === 'collected_unconfirmed');

  // Select all toggle
  const isAllSelected = unconfirmedTables.length > 0 && unconfirmedTables.every(i => selectedCollectIds.includes(i.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedCollectIds([]);
    } else {
      setSelectedCollectIds(unconfirmedTables.map(i => i.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedCollectIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Open Modal for single item
  const handleOpenConfirmModalSingle = (item: CollectedTableItem) => {
    setConfirmingTables([item]);
    setSelectedTargetDept(item.deptName); // Default to primary responsible department
    setShowAllDeptsInModal(false);
    setIsOrgModalOpen(true);
  };

  // Open Modal for batch selected items
  const handleOpenConfirmModalBatch = () => {
    if (selectedCollectIds.length === 0) return;
    const selectedItems = tables.filter(t => selectedCollectIds.includes(t.id));
    setConfirmingTables(selectedItems);
    // Default to the first item's primary responsible department
    setSelectedTargetDept(selectedItems[0].deptName);
    setShowAllDeptsInModal(false);
    setIsOrgModalOpen(true);
  };

  // Execute confirmation inside Modal
  const handleExecuteDispatch = () => {
    if (!selectedTargetDept) return;
    const targetIds = confirmingTables.map(t => t.id);
    
    setTables(prev => prev.map(t => {
      if (targetIds.includes(t.id)) {
        return {
          ...t,
          deptName: selectedTargetDept, // Update to chosen department
          status: 'pending_catalog'     // Move to Catalog Completion pipeline
        };
      }
      return t;
    }));

    setSelectedCollectIds(prev => prev.filter(id => !targetIds.includes(id)));
    setIsOrgModalOpen(false);

    if (confirmingTables.length === 1) {
      const item = confirmingTables[0];
      showToast(`已将数据表【${item.suggestedName || item.tableName}】分发给【${selectedTargetDept}】进行目录补全！`);
    } else {
      showToast(`成功批量分发 ${confirmingTables.length} 张物理表给【${selectedTargetDept}】并推送至目录补全！`);
    }
  };

  const uniqueSystems = Array.from(new Set(tables.map(t => t.systemName)));

  // Org tree search helper
  const filterOrgTree = (nodes: OrgNode[]): OrgNode[] => {
    if (!orgSearchQuery.trim()) return nodes;
    const q = orgSearchQuery.toLowerCase();
    return nodes.map(node => {
      const matchSelf = node.name.toLowerCase().includes(q) || node.code.toLowerCase().includes(q);
      const filteredChildren = node.children ? filterOrgTree(node.children) : [];
      if (matchSelf || filteredChildren.length > 0) {
        return {
          ...node,
          children: filteredChildren.length > 0 ? filteredChildren : node.children
        };
      }
      return null;
    }).filter(Boolean) as OrgNode[];
  };

  const visibleOrgTree = filterOrgTree(ORG_TREE_DATA);

  // Helper to render org nodes recursively
  const renderOrgNode = (node: OrgNode, level: number = 0) => {
    const isExpanded = expandedNodes.includes(node.id) || orgSearchQuery.trim() !== '';
    const isSelected = selectedOrgId === node.id;
    const hasChildren = node.children && node.children.length > 0;

    const deptTableCount = node.id === 'org_root'
      ? tables.filter(t => t.status === 'collected_unconfirmed').length
      : tables.filter(t => t.status === 'collected_unconfirmed' && t.deptName === node.name).length;

    return (
      <div key={node.id} className="select-none">
        <div
          onClick={() => handleSelectOrgNode(node)}
          className={`flex items-center justify-between py-2 px-2.5 rounded-xl cursor-pointer text-xs font-semibold transition-all ${
            isSelected
              ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
          style={{ paddingLeft: `${level * 16 + 10}px` }}
        >
          <div className="flex items-center gap-2 min-w-0 overflow-hidden">
            {hasChildren ? (
              <button
                onClick={(e) => toggleNodeExpand(node.id, e)}
                className={`p-0.5 rounded hover:bg-black/10 transition-colors ${
                  isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
              </button>
            ) : (
              <span className="w-3.5 h-3.5 inline-block shrink-0" />
            )}

            <Building2 className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-indigo-200' : 'text-indigo-600'}`} />
            
            <span className="truncate">{node.name}</span>
          </div>

          <span
            className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono shrink-0 font-bold ${
              isSelected
                ? 'bg-white/20 text-white'
                : deptTableCount > 0
                ? 'bg-amber-100 text-amber-800'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {deptTableCount} 表
          </span>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-0.5 space-y-0.5">
            {node.children!.map(child => renderOrgNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  // Compute Candidate Departments for Modal Selection
  const getCandidateDepartmentsForModal = (): {
    candidates: string[];
    isMultiDept: boolean;
    primaryDept: string;
    systemNameStr: string;
  } => {
    if (confirmingTables.length === 0) {
      return { candidates: [], isMultiDept: false, primaryDept: '', systemNameStr: '' };
    }

    const firstTable = confirmingTables[0];
    const systemNameStr = confirmingTables.length === 1 
      ? firstTable.systemName 
      : Array.from(new Set(confirmingTables.map(t => t.systemName))).join(' / ');

    // Collect candidates across selected tables
    const candidateSet = new Set<string>();
    confirmingTables.forEach(t => {
      const list = t.candidateDepts && t.candidateDepts.length > 0 ? t.candidateDepts : [t.deptName];
      list.forEach(d => candidateSet.add(d));
    });

    const candidates = Array.from(candidateSet);
    const primaryDept = firstTable.deptName;
    const isMultiDept = candidates.length > 1;

    return { candidates, isMultiDept, primaryDept, systemNameStr };
  };

  const modalDeptInfo = getCandidateDepartmentsForModal();
  const all14Depts = ORG_TREE_DATA[0].children ? ORG_TREE_DATA[0].children.map(c => c.name) : [];

  return (
    <div className="flex-1 flex flex-col gap-4 p-5 bg-[#f8fafc] overflow-y-auto select-none min-h-[600px] relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 duration-200 border border-slate-700">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl">
            <GitFork className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">补全分发</h2>
              <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                组织架构联动分发
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              选中待补全数据点击【确认补全】弹出组织机构选择框，自动区分单主责或多部门共管属性并进行准确分发。
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <div className="text-right">
            <div className="text-[11px] text-slate-400">待确认分发物理表</div>
            <div className="text-base font-bold font-mono text-amber-600">
              {tables.filter(t => t.status === 'collected_unconfirmed').length} <span className="text-xs font-normal text-slate-500">个</span>
            </div>
          </div>
          <div className="h-8 w-[1px] bg-slate-200" />
          <div className="text-right">
            <div className="text-[11px] text-slate-400">组织部门数</div>
            <div className="text-base font-bold font-mono text-indigo-600">
              14 <span className="text-xs font-normal text-slate-500">个司局</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split View: Left Org Tree + Right Collected Confirm Table */}
      <div className="grid grid-cols-12 gap-4 flex-1 items-start">
        
        {/* LEFT COLUMN: 组织机构树 (3 cols) */}
        <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col min-h-[580px]">
          {/* Header */}
          <div className="p-3.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                组织机构树
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-200/60 px-1.5 py-0.2 rounded font-semibold">
              14 司局
            </span>
          </div>

          {/* Org Tree Search */}
          <div className="p-3 border-b border-slate-100 bg-white">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="搜索部门司局..."
                value={orgSearchQuery}
                onChange={(e) => setOrgSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Tree View Body */}
          <div className="p-2 flex-1 overflow-y-auto max-h-[500px]">
            {visibleOrgTree.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                未找到匹配的部门
              </div>
            ) : (
              visibleOrgTree.map(node => renderOrgNode(node, 0))
            )}
          </div>

          {/* Org Tree Footer */}
          <div className="p-3 bg-slate-50 border-t border-slate-200/80 text-[11px] text-slate-500 flex items-center justify-between">
            <span>当前选中:</span>
            <span className="font-bold text-indigo-600 truncate max-w-[150px]">
              {selectedOrgName}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: 采集数据确认与分发工作区 (9 cols) */}
        <div className="col-span-12 lg:col-span-9 space-y-4">
          
          {/* Top Filter & Batch Action Bar */}
          <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-amber-900 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-xl text-amber-700 shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                  采集数据表待确认区
                  <span className="text-xs font-normal text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-200">
                    {selectedOrgName}
                  </span>
                </h4>
                <p className="text-[11px] text-amber-800/80">勾选数据后点击“确认补全”将弹出组织机构选择框进行部门匹配与确认分发</p>
              </div>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-amber-900">
                <Filter className="w-3.5 h-3.5 text-amber-700" />
                <select
                  value={selectedSysFilter}
                  onChange={(e) => setSelectedSysFilter(e.target.value)}
                  className="bg-white border border-amber-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 font-medium"
                >
                  <option value="all">所有来源系统</option>
                  {uniqueSystems.map(sys => (
                    <option key={sys} value={sys}>{sys}</option>
                  ))}
                </select>
              </div>

              <div className="relative flex-1 md:w-52">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="搜索物理表名/推测名..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-amber-200 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>

              <button
                onClick={handleOpenConfirmModalBatch}
                disabled={selectedCollectIds.length === 0}
                className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                <CheckSquare className="w-4 h-4" />
                <span>确认补全 {selectedCollectIds.length > 0 ? `(${selectedCollectIds.length})` : ''}</span>
              </button>
            </div>
          </div>

          {/* Table Data Grid List */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
            {/* Table Header Controls */}
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleSelectAll}
                  className="flex items-center gap-1.5 hover:text-slate-900 text-slate-700"
                >
                  {isAllSelected ? (
                    <CheckSquare className="w-4 h-4 text-indigo-600" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400" />
                  )}
                  <span>全选 ({unconfirmedTables.length})</span>
                </button>
                <span className="text-slate-300">|</span>
                <span>采集表物理明细与归口部门属性</span>
              </div>

              <div className="text-[11px] text-slate-400 font-mono">
                选中 {selectedCollectIds.length} / {unconfirmedTables.length} 项
              </div>
            </div>

            {/* List Body */}
            {unconfirmedTables.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-sm font-bold text-slate-800">该部门下所有采集表均已确认推送分发！</p>
                <p className="text-xs text-slate-500">
                  当前【{selectedOrgName}】暂无待确认的新采集物理表。您可以在左侧树中切换其他司局查看。
                </p>
                {selectedOrgId !== 'org_root' && (
                  <button
                    onClick={() => {
                      setSelectedOrgId('org_root');
                      setSelectedOrgName('国家市场监督管理总局');
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 transition-colors"
                  >
                    查看全局所有部门
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {unconfirmedTables.map((item) => {
                  const isChecked = selectedCollectIds.includes(item.id);
                  const isMultiDept = (item.candidateDepts?.length || 1) > 1;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-slate-50/80 ${
                        isChecked ? 'bg-amber-50/30' : ''
                      }`}
                    >
                      {/* Left Item Details */}
                      <div className="flex items-start gap-3.5 flex-1">
                        <button
                          onClick={() => toggleSelect(item.id)}
                          className="mt-1 text-slate-400 hover:text-indigo-600 shrink-0"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>

                        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 shrink-0">
                          <Database className="w-5 h-5" />
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold font-mono text-slate-900">
                              {item.tableName}
                            </h4>
                            <span className="text-xs font-semibold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-200">
                              推测名: {item.suggestedName}
                            </span>
                            
                            {/* Department Type Badge */}
                            {isMultiDept ? (
                              <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.2 rounded flex items-center gap-1">
                                <GitFork className="w-3 h-3 text-amber-600" />
                                多部门共管 ({item.candidateDepts?.length} 个关联司局)
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.2 rounded">
                                单一主责部门
                              </span>
                            )}

                            <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded border border-slate-200">
                              {item.dbType}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-sans">
                            <span className="flex items-center gap-1 text-slate-800 font-semibold bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                              <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                              主责部门: {item.deptName}
                            </span>
                            <span>•</span>
                            <span>来源系统: {item.systemName} ({item.dbName})</span>
                            <span>•</span>
                            <span className="font-mono text-indigo-600 font-semibold">{item.fieldCount} 个列</span>
                            <span>•</span>
                            <span className="font-mono text-slate-600">{item.rowCount}</span>
                          </div>

                          {/* Field Badge Preview */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {item.fields.map(f => (
                              <span key={f.id} className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                                {f.isPk && '🔑 '}{f.name} ({f.label})
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Action */}
                      <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 justify-end">
                        <div className="text-right hidden xl:block">
                          <div className="text-[11px] text-slate-400">采集时间</div>
                          <div className="text-xs font-mono text-slate-600">{item.collectTime}</div>
                        </div>

                        <button
                          onClick={() => handleOpenConfirmModalSingle(item)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs active:scale-[0.98]"
                        >
                          <Check className="w-3.5 h-3.5 text-amber-400" />
                          <span>确认补全</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ================= 组织机构选择弹窗 Modal ================= */}
      {isOrgModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">确认补全 - 责任组织机构选择</h3>
                  <p className="text-[11px] text-slate-400">核实并指定本次目录补全责任分派部门</p>
                </div>
              </div>

              <button
                onClick={() => setIsOrgModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              
              {/* Selected Data Summary Box */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                <div className="text-[11px] text-slate-400 font-medium">待补全数据标的:</div>
                {confirmingTables.length === 1 ? (
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-slate-900">{confirmingTables[0].tableName}</span>
                    <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[11px] font-sans">
                      {confirmingTables[0].suggestedName}
                    </span>
                  </div>
                ) : (
                  <div className="font-bold text-slate-900">
                    已勾选 {confirmingTables.length} 张物理数据表 ({confirmingTables.map(t => t.tableName).slice(0, 2).join(', ')}...)
                  </div>
                )}
                <div className="text-[11px] text-slate-500 flex items-center gap-2 font-sans pt-0.5">
                  <span>所属来源系统: <strong className="text-slate-800">{modalDeptInfo.systemNameStr}</strong></span>
                </div>
              </div>

              {/* Department System Attribute Banner & Notice */}
              {modalDeptInfo.isMultiDept ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-amber-900">
                    <GitFork className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>多部门共管系统提示</span>
                    <span className="text-[10px] bg-amber-200/80 text-amber-900 px-1.5 py-0.2 rounded font-mono">
                      {modalDeptInfo.candidates.length} 个关联部门
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    该列表所属系统归属于多个部门共管，请从以下关联部门中选择本次目录补全的具体责任部门：
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>单一主责部门系统</span>
                    <span className="text-[10px] bg-emerald-200/80 text-emerald-900 px-1.5 py-0.2 rounded">
                      默认主责
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-800 leading-relaxed">
                    该列表所属系统仅包含单一主责部门，已默认自动为您选中主责部门【{modalDeptInfo.primaryDept}】。
                  </p>
                </div>
              )}

              {/* Department Options Selection List */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>选择归口责任部门:</span>
                  <button
                    onClick={() => setShowAllDeptsInModal(!showAllDeptsInModal)}
                    className="text-[11px] text-indigo-600 hover:text-indigo-800 font-normal hover:underline"
                  >
                    {showAllDeptsInModal ? '仅看关联候选部门' : '切换选择全量 14 司局...'}
                  </button>
                </div>

                <div className="space-y-1.5">
                  {(showAllDeptsInModal ? all14Depts : modalDeptInfo.candidates).map((dept) => {
                    const isSelected = selectedTargetDept === dept;
                    const isPrimary = dept === modalDeptInfo.primaryDept;

                    return (
                      <div
                        key={dept}
                        onClick={() => setSelectedTargetDept(dept)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-indigo-50/90 border-indigo-500 text-indigo-950 font-bold shadow-2xs ring-1 ring-indigo-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                            isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>

                          <Building2 className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                          
                          <span className="text-sm">{dept}</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {isPrimary && (
                            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                              主责部门
                            </span>
                          )}
                          {!isPrimary && modalDeptInfo.candidates.includes(dept) && (
                            <span className="text-[10px] font-medium bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200">
                              共管部门
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <div className="text-[11px] text-slate-500 font-mono">
                当前选中: <strong className="text-indigo-600">{selectedTargetDept || '未选择'}</strong>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsOrgModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 text-xs font-semibold transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleExecuteDispatch}
                  disabled={!selectedTargetDept}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>确认分发并提交</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
