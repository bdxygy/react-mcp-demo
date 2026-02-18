import { useState } from 'react'
import {
  Building2,
  ChevronDown,
  ChevronUp,
  Ellipsis,
  EllipsisVertical,
  ListFilter,
  PanelLeftClose,
  Plus,
  Settings,
  LayoutDashboard,
  Shield,
  ClipboardList,
  SquareCheckBig,
  CalendarRange,
  Star,
  EqualApproximately,
  ChevronsDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { SearchInput } from '@/components/ui/input'

// Types
interface TestCase {
  id: string
  priority: 'High' | 'Medium' | 'Low'
  code: string
  title: string
}

interface TestSuite {
  id: string
  name: string
  testCases: TestCase[]
  children?: TestSuite[]
}

// Mock data
const testSuites: TestSuite[] = [
  {
    id: '1',
    name: 'Authorization',
    testCases: [
      { id: '1-1', priority: 'Medium', code: 'PQ-01', title: 'User get invitation email from admin' },
      { id: '1-2', priority: 'Low', code: 'PQ-03', title: 'User fails to receive invitation email' },
    ],
    children: [
      {
        id: '1-1-1',
        name: 'Login via Email',
        testCases: [
          { id: '1-1-1-1', priority: 'Medium', code: 'PQ-01', title: 'User get invitation email from admin' },
        ],
      },
      {
        id: '1-1-2',
        name: 'Error Case',
        testCases: [
          { id: '1-1-2-1', priority: 'Medium', code: 'PQ-01', title: 'User get invitation email from admin' },
        ],
      },
      {
        id: '1-1-3',
        name: 'Login via OTP',
        testCases: [
          { id: '1-1-3-1', priority: 'Medium', code: 'PQ-01', title: 'User get invitation email from admin' },
        ],
      },
      {
        id: '1-1-4',
        name: 'Login via Phone',
        testCases: [],
      },
    ],
  },
  {
    id: '2',
    name: 'Dashboard',
    testCases: [],
  },
  {
    id: '3',
    name: 'Project',
    testCases: [],
  },
]

const menuItems = [
  { icon: LayoutDashboard, label: 'Projects Overview', active: false },
  { icon: Shield, label: 'RAID', active: false },
  { icon: ClipboardList, label: 'All Tasks', active: false },
  { icon: SquareCheckBig, label: 'QACA', active: true, hasSubmenu: true },
  { icon: SquareCheckBig, label: 'Test Repository', active: false },
  { icon: ClipboardList, label: 'Test Plan', active: false },
  { icon: ClipboardList, label: 'Test Run', active: false },
]

const myTaskItems = [
  { icon: CalendarRange, label: 'Today and Overdue' },
  { label: 'Assigned to Me', avatar: 'US' },
]

const favoriteSprints = ['Drop 18.2', 'Enhancement Live Query', 'Drop 18']

// Suite Tree Item Component
function SuiteTreeItem({
  suite,
  depth = 0,
  selectedSuite,
  onSelectSuite,
  expandedSuites,
  onToggleExpand,
}: {
  suite: TestSuite
  depth?: number
  selectedSuite: string | null
  onSelectSuite: (suite: TestSuite) => void
  expandedSuites: Set<string>
  onToggleExpand: (id: string) => void
}) {
  const hasChildren = suite.children && suite.children.length > 0
  const isExpanded = expandedSuites.has(suite.id)
  const isSelected = selectedSuite === suite.id

  return (
    <div>
      <div
        className={`flex flex-row justify-between items-center gap-2 py-3 px-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 ${isSelected ? 'bg-gray-50' : ''}`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => onSelectSuite(suite)}
      >
        <div className="flex items-center gap-2">
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleExpand(suite.id)
              }}
              className="p-0"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 text-gray-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500" />
              )}
            </button>
          )}
          {!hasChildren && depth > 0 && (
            <div className="w-4 h-4 flex items-center justify-center">
              <div className="w-px h-4 bg-gray-300" />
            </div>
          )}
          <span className="text-sm text-gray-700">{suite.name}</span>
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <EllipsisVertical className="h-4 w-4 text-gray-400" />
        </button>
      </div>
      {hasChildren && isExpanded && (
        <div className="mt-1 space-y-1">
          {suite.children!.map((child) => (
            <SuiteTreeItem
              key={child.id}
              suite={child}
              depth={depth + 1}
              selectedSuite={selectedSuite}
              onSelectSuite={onSelectSuite}
              expandedSuites={expandedSuites}
              onToggleExpand={onToggleExpand}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// Test Case Table Row Component
function TestCaseRow({ testCase }: { testCase: TestCase }) {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'High':
        return <ChevronsDown className="h-4 w-4 text-red-500" />
      case 'Medium':
        return <EqualApproximately className="h-4 w-4 text-yellow-500" />
      case 'Low':
        return <ChevronDown className="h-4 w-4 text-blue-500" />
      default:
        return <EqualApproximately className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="flex flex-row items-center gap-8 px-3 py-3 border-b border-gray-200 hover:bg-gray-50">
      <Checkbox />
      <div className="flex items-center gap-2 w-20">
        {getPriorityIcon(testCase.priority)}
        <span className="text-sm text-gray-700">{testCase.priority}</span>
      </div>
      <span className="text-sm text-gray-700 w-16">{testCase.code}</span>
      <span className="text-sm text-gray-700 flex-1">{testCase.title}</span>
      <button className="p-1 hover:bg-gray-100 rounded">
        <EllipsisVertical className="h-4 w-4 text-gray-400" />
      </button>
    </div>
  )
}

// Test Case Accordion Component
function TestCaseAccordion({
  suite,
  isExpanded,
  onToggle,
  depth = 0,
}: {
  suite: TestSuite
  isExpanded: boolean
  onToggle: () => void
  depth?: number
}) {
  const hasChildren = suite.children && suite.children.length > 0

  return (
    <div className="border border-gray-200 rounded-lg bg-white mb-2">
      <Collapsible open={isExpanded} onOpenChange={onToggle}>
        <CollapsibleTrigger asChild>
          <div
            className="flex flex-row justify-between items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
            style={{ paddingLeft: `${depth * 24 + 10}px` }}
          >
            <div className="flex items-center gap-2">
              <Checkbox onClick={(e) => e.stopPropagation()} />
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 text-gray-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500" />
              )}
              <span className="text-sm font-medium text-gray-700">{suite.name}</span>
              {suite.testCases.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {suite.testCases.length}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <Plus className="h-4 w-4 text-gray-500" />
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <EllipsisVertical className="h-4 w-4 text-gray-500" />
              </button>
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          {isExpanded && (
            <>
              {/* Table Header */}
              <div className="flex flex-row items-center gap-8 px-3 py-3 border-t border-gray-200 bg-gray-50">
                <Checkbox />
                <span className="text-xs font-medium text-gray-500 w-20">Priority</span>
                <span className="text-xs font-medium text-gray-500 w-16">Code</span>
                <span className="text-xs font-medium text-gray-500 flex-1">Test Case Title</span>
              </div>
              {/* Table Body */}
              {suite.testCases.map((tc) => (
                <TestCaseRow key={tc.id} testCase={tc} />
              ))}
              {/* Nested Suites */}
              {hasChildren &&
                suite.children!.map((child) => (
                  <div
                    key={child.id}
                    className="border-t border-gray-200"
                    style={{ paddingLeft: `${depth * 24}px` }}
                  >
                    <TestCaseAccordion
                      suite={child}
                      isExpanded={false}
                      onToggle={() => {}}
                      depth={depth + 1}
                    />
                  </div>
                ))}
            </>
          )}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

export default function QACADashboardPage() {
  const [selectedSuite, setSelectedSuite] = useState<TestSuite | null>(testSuites[0])
  const [expandedSuites, setExpandedSuites] = useState<Set<string>>(new Set(['1', '1-1-1']))
  const [expandedAccordions, setExpandedAccordions] = useState<Set<string>>(new Set(['1']))

  const toggleSuiteExpand = (id: string) => {
    setExpandedSuites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const toggleAccordion = (id: string) => {
    setExpandedAccordions((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex flex-row justify-between items-center px-6 py-3 border-b border-gray-200 bg-white">
        <div className="flex flex-row items-end">
          <span className="text-sm font-semibold text-gray-900">DASHBOARD</span>
        </div>
        <div className="flex flex-row items-center gap-4">
          {/* Organization Dropdown */}
          <Select defaultValue="sp">
            <SelectTrigger className="w-[180px] h-8">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-gray-500" />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sp">S&P</SelectItem>
              <SelectItem value="telkomsel">Telkomsel</SelectItem>
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="h-6" />

          {/* User Dropdown */}
          <Select defaultValue="us">
            <SelectTrigger className="w-[180px] h-8">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-xs bg-blue-500 text-white">
                    US
                  </AvatarFallback>
                </Avatar>
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">Udin Samsudin</SelectItem>
              <SelectItem value="logout">Logout</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-row justify-center items-stretch gap-6 p-6">
        {/* Sidebar */}
        <aside className="flex flex-col gap-4 p-4 w-[242px] bg-gray-50 border border-gray-200 rounded-lg">
          {/* Project Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Projects</label>
            <Select defaultValue="corporate">
              <SelectTrigger className="w-full h-10">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-gray-500" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="corporate">Corporate Intranet Portal</SelectItem>
                <SelectItem value="mobile">Mobile App</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Navigation Menu */}
          <nav className="flex flex-col gap-4 flex-1">
            <div className="flex flex-col gap-1">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left hover:bg-gray-100 ${item.active ? 'bg-gray-100 font-medium' : 'text-gray-600'}`}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.hasSubmenu && <ChevronDown className="h-4 w-4" />}
                </button>
              ))}
            </div>

            <Separator />

            {/* My Task Section */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-gray-700">My Task</span>
              <div className="flex flex-col gap-1">
                {myTaskItems.map((item, index) => (
                  <button
                    key={index}
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left text-gray-600 hover:bg-gray-100"
                  >
                    {item.icon ? (
                      <item.icon className="h-4 w-4" />
                    ) : (
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-[10px] bg-blue-500 text-white">
                          {item.avatar}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Favorites Sprint Section */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-gray-700">Favourites Sprint</span>
              <div className="flex flex-col gap-1">
                {favoriteSprints.map((sprint, index) => (
                  <button
                    key={index}
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left text-gray-600 hover:bg-gray-100"
                  >
                    <span className="flex-1">{sprint}</span>
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
            <Button variant="ghost" className="justify-start gap-2 text-gray-600">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            <Button className="justify-center gap-2">
              <Plus className="h-4 w-4" />
              Create
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex flex-col gap-4 flex-1 bg-white border border-gray-200 rounded-lg">
          {/* Page Header */}
          <div className="flex flex-col gap-4 p-4 border-b border-gray-200">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/qaca">QACA</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/qaca/repository">Test Repository</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/qaca/repository/team">...</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Team</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Title and Actions */}
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-col gap-2">
                <h1 className="text-lg font-semibold text-gray-900">Team Repository</h1>
                <p className="text-sm text-gray-500">7 Suites - 10 Cases</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create New
                  <ChevronDown className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Ellipsis className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-row justify-between px-4">
            <div className="flex items-center gap-2">
              <SearchInput
                placeholder="Search by Suites/Case"
                className="w-[300px] h-10"
              />
              <Button variant="outline" className="gap-2">
                <ListFilter className="h-4 w-4" />
                Filter
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <SearchInput
                placeholder="Search by Suites/Case"
                className="w-[300px] h-10"
              />
              <Button variant="outline" className="gap-2">
                <ListFilter className="h-4 w-4" />
                Filter
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Content Area - Suites Panel + Test Cases */}
          <div className="flex flex-row flex-1 border-t border-gray-200">
            {/* Left Panel - Suites Tree */}
            <div className="flex flex-col w-[297px] border-r border-gray-200">
              <div className="flex flex-row justify-between items-center px-4 py-2 border-b border-gray-200">
                <span className="text-sm font-medium text-gray-700">Suites</span>
                <div className="flex items-center gap-1">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Plus className="h-4 w-4 text-gray-500" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <PanelLeftClose className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
              </div>
              <ScrollArea className="flex-1 p-2">
                <div className="space-y-1">
                  {testSuites.map((suite) => (
                    <SuiteTreeItem
                      key={suite.id}
                      suite={suite}
                      selectedSuite={selectedSuite?.id || null}
                      onSelectSuite={setSelectedSuite}
                      expandedSuites={expandedSuites}
                      onToggleExpand={toggleSuiteExpand}
                    />
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Right Panel - Test Cases */}
            <div className="flex flex-col flex-1 bg-gray-50 p-3">
              <ScrollArea className="flex-1">
                {testSuites.map((suite) => (
                  <TestCaseAccordion
                    key={suite.id}
                    suite={suite}
                    isExpanded={expandedAccordions.has(suite.id)}
                    onToggle={() => toggleAccordion(suite.id)}
                  />
                ))}
              </ScrollArea>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
