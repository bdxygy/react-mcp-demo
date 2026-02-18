import { useState } from 'react'
import {
  Building2,
  ChevronDown,
  CircleDashed,
  CircleDotDashed,
  EllipsisVertical,
  ListFilter,
  Menu,
  Plus,
  Tag,
  EqualApproximately,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { SearchInput } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

const backlogData = [
  {
    id: 1,
    name: '[BE] Diagram Sync',
    key: 'SCIP-321',
    label: 'Developer',
    labelVariant: 'developer' as const,
    priority: 'Medium',
    assignee: 'Ridwan Camel',
    endDate: '22-Jan-2024',
    status: 'To Do',
    type: 'Dev',
    code: '1-322--405',
  },
  {
    id: 2,
    name: '[BE] Refaactor Modal Title',
    key: 'SCIP-214',
    label: 'Developer',
    labelVariant: 'developer' as const,
    priority: 'Medium',
    assignee: 'Ridwan Camel',
    endDate: '03-Sep-2025',
    status: 'To Do',
    type: 'Dev',
    code: '1-304-322',
  },
  {
    id: 3,
    name: '[Creative] User Research',
    key: 'SCIP-332',
    label: 'Creative',
    labelVariant: 'creative' as const,
    priority: 'Medium',
    assignee: 'Bahlil Ente',
    endDate: '24-Oct-2025',
    status: 'To Do',
    type: 'Dev',
    code: '8-223--485',
  },
  {
    id: 4,
    name: '[FE] Assesment Modal DIalog',
    key: 'SCIP-425',
    label: 'Developer',
    labelVariant: 'developer' as const,
    priority: 'Medium',
    assignee: 'Ridwan Camel',
    endDate: '10-May-2025',
    status: 'To Do',
    type: 'Ops',
    code: '1-394-493',
  },
  {
    id: 5,
    name: '[QA] Test Case Creation',
    key: 'SCIP-436',
    label: 'QA',
    labelVariant: 'qa' as const,
    priority: 'Medium',
    assignee: 'Bahlil Ente',
    endDate: '14-Feb-2025',
    status: 'To Do',
    type: 'Ops',
    code: '4-392-474',
  },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('backlog')
  const [isActive, setIsActive] = useState(true)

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
            <SelectTrigger className="w-[120px] h-8">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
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
            <SelectTrigger className="w-[160px] h-8">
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

      {/* Page Wrapper */}
      <div className="flex flex-row justify-center p-6">
        <div className="flex flex-row justify-center py-4 w-full max-w-[1464px]">
          <div className="flex flex-col gap-4 w-full bg-white border border-gray-200 rounded-lg p-4">
            {/* Breadcrumb Section */}
            <div className="flex flex-col gap-4 p-4 border border-gray-200 rounded-lg bg-white">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <Menu className="h-4 w-4 text-gray-500" />
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Corporate Intranet Portal</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              {/* Title and Switch */}
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-row items-center gap-4">
                    <Badge variant="outline" className="gap-1">
                      PRD
                    </Badge>
                  </div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    Corporate Intranet Portal
                  </h1>
                  <p className="text-sm text-gray-500">
                    Last Updated at October 24, 2025
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={isActive} onCheckedChange={setIsActive} />
                  <span className="text-sm text-gray-600">
                    {isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="bg-transparent p-0 h-auto gap-1">
                  <TabsTrigger
                    value="summary"
                    className="data-[state=active]:bg-gray-100 data-[state=active]:shadow-none rounded-md"
                  >
                    Summary
                  </TabsTrigger>
                  <TabsTrigger
                    value="members"
                    className="data-[state=active]:bg-gray-100 data-[state=active]:shadow-none rounded-md"
                  >
                    Members
                  </TabsTrigger>
                  <TabsTrigger
                    value="sprints"
                    className="data-[state=active]:bg-gray-100 data-[state=active]:shadow-none rounded-md"
                  >
                    Sprints
                  </TabsTrigger>
                  <TabsTrigger
                    value="backlog"
                    className="data-[state=active]:bg-gray-100 data-[state=active]:shadow-none rounded-md"
                  >
                    Backlog
                  </TabsTrigger>
                  <TabsTrigger
                    value="operations"
                    className="data-[state=active]:bg-gray-100 data-[state=active]:shadow-none rounded-md"
                  >
                    Operations
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-row justify-between items-center px-4">
              <div className="flex flex-row items-center gap-3">
                <span className="text-sm font-medium text-gray-900">
                  All Backlog
                </span>
                <Badge
                  variant="outline"
                  className="rounded-full px-2 py-0.5 text-xs"
                >
                  19
                </Badge>
                <SearchInput
                  placeholder="Search Backlog"
                  className="w-[200px] h-8"
                />
              </div>
              <div className="flex flex-row items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1 h-8">
                  <ListFilter className="h-4 w-4" />
                  Add Sprint
                  <ChevronDown className="h-3 w-3" />
                </Button>
                <Button size="sm" className="gap-1 h-8">
                  <Plus className="h-4 w-4" />
                  Create
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="px-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[250px]">
                      <div className="flex items-center gap-1">
                        Name
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[100px]">
                      <div className="flex items-center gap-1">
                        Key
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[120px]">
                      <div className="flex items-center gap-1">
                        Label
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[100px]">
                      <div className="flex items-center gap-1">
                        Priority
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[150px]">
                      <div className="flex items-center gap-1">
                        Assignee
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[120px]">
                      <div className="flex items-center gap-1">
                        End Date
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[100px]">
                      <div className="flex items-center gap-1">
                        Status
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="w-[60px]">
                      <div className="flex items-center gap-1">
                        Action
                        <ChevronDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {backlogData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CircleDotDashed className="h-4 w-4 text-gray-400" />
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-gray-900">
                              {item.name}
                            </span>
                            <span className="text-xs text-gray-500">
                              {item.type} • {item.code}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-blue-600">
                          {item.key}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={item.labelVariant}
                          className="gap-1 text-xs"
                        >
                          <Tag className="h-3 w-3" />
                          {item.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <EqualApproximately className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm text-gray-700">
                            {item.priority}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs bg-gray-200 text-gray-600">
                              {item.assignee
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-gray-700">
                            {item.assignee}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-700">
                          {item.endDate}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="todo" className="gap-1 text-xs">
                          <CircleDashed className="h-3 w-3" />
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <EllipsisVertical className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex flex-row justify-between items-center px-4 pt-2">
              <span className="text-sm text-gray-500">Showing 5 of 39 data</span>
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">3</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">5</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
