import {ListView} from "@/components/refine-ui/views/list-view.tsx";
import {Search} from "lucide-react";
import {useMemo, useState} from "react";
import {Select, SelectItem, SelectValue, SelectContent, SelectTrigger} from "@/components/ui/select.tsx";
import {DEPARTMENT_OPTIONS} from "@/Constants";
import {Input} from "@/components/ui/input.tsx";
import {useTable} from "@refinedev/react-table";
import {Subject} from "@/types";
import {Badge} from "@/components/ui/badge.tsx";
import {ColumnDef} from "@tanstack/react-table";
import {DataTable} from "@/components/refine-ui/data-table/data-table.tsx";

const SubjectsList = () => {
    const [searchQuery, setSearchQuery] = useState ('')
    const [selectedDepartment, setSelectedDepartment] = useState('all')

    const deparmentFilters = selectedDepartment === 'all' ? [] : [{field: 'department', operator: 'eq' as const, value: selectedDepartment}];
    const searchFilters = searchQuery ? [{field: 'name', operator: 'contains' as const, value: searchQuery}] : [];

    const subjectTable = useTable<Subject>({
        columns: useMemo<ColumnDef<Subject>[]>(() => [
            {
                id: 'code',
                accessorKey: 'code',
                size: 100,
                header: () => <p className="column-title ml-2">Code</p>,
                cell: ({getValue}) => <Badge>{getValue<string>()}</Badge>
            },
            {
                id: 'name',
                accessorKey: 'name',
                size: 200,
                header: () => <p className="column-title">Name</p>,
                cell: ({getValue}) => <span className="text-foreground">{getValue<string>()}</span>,
                filterFn: 'includesString'
            },
            {
                id: 'department',
                accessorKey: 'department',
                size: 150,
                header: () => <p className="column-title">Department</p>,
                cell: ({getValue}) => <Badge variant="secondary">{getValue<string>()}</Badge>
            },
            {
               id: 'description',
               accessorKey: 'description',
               size: 300,
               header: () => <p className="column-title">Description</p>,
               cell: ({getValue}) => <span className="truncate line-clamp-2">{getValue<string>()}</span>
            }
        ], []),
        refineCoreProps: {
            resource: 'subjects',
            pagination: {pageSize: 10, mode: 'server'},
            filters: {
                permanent: [...deparmentFilters, ...searchFilters]
            },
            sorters: {
                initial: [
                    {field: 'id', order: 'desc'}
                ]
            },
        }

    });

    return (
        <ListView>
            <div className="intro-row">
                <div className="actions-row">
                    <div className="search-field relative flex items-center">
                        <Search className="search-icon absolute left-3 top-1/2 -translate-y-1/2"/>
                        <Input
                            type="text"
                            placeholder="Search departments..."
                            className="pl-10 w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div className="flex gap-2 w-full sm:w-auto ">
                        <Select
                            value = {selectedDepartment}
                            onValueChange = {setSelectedDepartment}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select department"/>
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                {DEPARTMENT_OPTIONS.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            <h1 className="title"> Subjects</h1>

            <DataTable table={subjectTable} />
        </ListView>
    )
}
export default SubjectsList
