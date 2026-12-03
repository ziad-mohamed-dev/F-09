"use client";

import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/features/orders-core/format";
import { DEFAULT_STAFF_STATUSES, useStaffOrderTable, type StaffStatusFilter } from "./staff-order-table";
import { statusLabels } from "@/features/orders-core/data";
import { ORDER_STATUSES } from "@/features/orders-core/constants";
import type { Order, OrderStatus } from "@/features/orders-core/schemas";
import { useTrackingOrders } from "@/features/orders-core/hooks";

const mobileCells: Record<string, string> = {
	orderNumber: "max-md:col-start-1 max-md:row-start-1",
	placedAt: "max-md:col-start-1 max-md:row-start-2 max-md:text-xs text-muted-foreground",
	firstName: "max-md:col-start-1 max-md:row-start-3",
	cupQuantity: "max-md:col-start-2 max-md:row-start-3 max-md:text-end",
	status: "max-md:col-start-2 max-md:row-span-2 max-md:row-start-1 max-md:justify-self-end",
	action: "max-md:col-span-2 max-md:[&:has([data-order-action])]:mt-1 max-md:[&:not(:has([data-order-action]))]:sr-only",
};

type SortOption = "oldest" | "newest";

const SORT_OPTIONS = [
	{ value: "oldest", label: "الأقدم أولًا" },
	{ value: "newest", label: "الأحدث أولًا" },
] as const satisfies readonly { value: SortOption; label: string }[];

const sortLabels: Record<SortOption, string> = {
	oldest: "الأقدم أولًا",
	newest: "الأحدث أولًا",
};

const softTintSelectionClass = (alignment: "center" | "start") => cn(
	"h-11 w-full rounded-lg border border-input bg-card px-3 font-semibold text-foreground",
	alignment === "center" ? "justify-center" : "justify-start",
	"hover:border-primary/40 hover:bg-card",
	"aria-pressed:border-primary/70 aria-pressed:bg-secondary aria-pressed:font-extrabold aria-pressed:text-foreground aria-pressed:hover:border-primary/70 aria-pressed:hover:bg-secondary",
	"data-pressed:border-primary/70 data-pressed:bg-secondary data-pressed:font-extrabold data-pressed:text-foreground data-pressed:hover:border-primary/70 data-pressed:hover:bg-secondary",
);

const selectionItemClass = (alignment: "center" | "start") => softTintSelectionClass(alignment);

const statusGroupClass = "grid w-full grid-cols-2 gap-2";

const sortGroupClass = "flex w-full flex-col gap-2";

const normalizeStatuses = (statuses: readonly OrderStatus[]): OrderStatus[] =>
	ORDER_STATUSES.filter((status) => statuses.includes(status));

const defaultStatuses = (): OrderStatus[] => [...DEFAULT_STAFF_STATUSES];

const QueueNotice = ({ title, description, action }: { title: string; description: string; action?: ReactNode }) => (
	<Empty className="min-h-36">
		<EmptyHeader>
			<EmptyTitle className="font-extrabold text-primary">{title}</EmptyTitle>
			<EmptyDescription>{description}</EmptyDescription>
			{action}
		</EmptyHeader>
	</Empty>
);

const FilterPanel = ({
	idPrefix,
	statuses,
	sort,
	onStatusesChange,
	onSortChange,
	onReset,
	onApply,
}: {
	idPrefix: string;
	statuses: readonly OrderStatus[];
	sort: SortOption;
	onStatusesChange: (statuses: readonly OrderStatus[]) => void;
	onSortChange: (sort: SortOption) => void;
	onReset: () => void;
	onApply: () => void;
}) => {
	const statusItemClass = selectionItemClass("center");
	const sortItemClass = selectionItemClass("start");

	return (
		<div className="flex flex-col gap-4">
			<Field className="gap-2">
				<FieldTitle id={`${idPrefix}-status`} className="font-bold text-primary">الحالات</FieldTitle>
				<ToggleGroup
					multiple
					value={[...statuses]}
					onValueChange={(value) => onStatusesChange(value as readonly OrderStatus[])}
					aria-labelledby={`${idPrefix}-status`}
					className={statusGroupClass}
				>
					{ORDER_STATUSES.map((status) => (
						<ToggleGroupItem
							key={status}
							value={status}
							variant="outline"
							className={statusItemClass}
						>
							<span>{statusLabels[status]}</span>
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</Field>
			<Field className="gap-2">
				<FieldTitle id={`${idPrefix}-sort`} className="font-bold text-primary">الترتيب</FieldTitle>
				<ToggleGroup
					value={[sort]}
					onValueChange={(value) => {
						const next = value[0];
						if (next === "oldest" || next === "newest") onSortChange(next);
					}}
					aria-labelledby={`${idPrefix}-sort`}
					className={sortGroupClass}
				>
					{SORT_OPTIONS.map((option) => (
						<ToggleGroupItem
							key={option.value}
							value={option.value}
							variant="outline"
							className={sortItemClass}
						>
							<span>{option.label}</span>
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</Field>
			{statuses.length === 0 && (
				<p role="status" className="rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-sm text-muted-foreground">
					لم تحدد أي حالة. اختر حالة واحدة على الأقل قبل تطبيق التصفية.
				</p>
			)}
			<div className="grid grid-cols-2 gap-2">
				<Button type="button" variant="outline" className="min-h-11 bg-card" onClick={onReset}>
					استعادة الافتراضي
				</Button>
				<Button type="button" className="min-h-11" onClick={onApply}>
					تطبيق
				</Button>
			</div>
		</div>
	);
};

const OrderBoard = ({ orders }: { orders: readonly Order[] }) => {
	const table = useStaffOrderTable(orders);
	const searchInput = useRef<HTMLInputElement>(null);
	const filterTriggers = useRef<HTMLDivElement>(null);
	const focusedAction = useRef<HTMLElement | null>(null);
	const { columnFilters, sorting, pagination: { pageIndex, pageSize } } = table.state;
	const search = (columnFilters.find(({ id }) => id === "orderNumber")?.value ?? "") as string;
	const statusFilter = (columnFilters.find(({ id }) => id === "status")?.value ?? DEFAULT_STAFF_STATUSES) as StaffStatusFilter;
	const sortOption: SortOption = sorting[0]?.desc === true ? "newest" : "oldest";
	const filterTriggerLabel = `تصفية وترتيب الطلبات: ${formatNumber(statusFilter.length)} من ${formatNumber(ORDER_STATUSES.length)} حالات مختارة، ${sortLabels[sortOption]}`;
	const setFilter = (columnId: "orderNumber" | "status", value: string | readonly OrderStatus[]) => {
		table.getColumn(columnId)?.setFilterValue(value);
		table.resetPageIndex();
	};
	const setStatuses = (statuses: readonly OrderStatus[]) => setFilter("status", normalizeStatuses(statuses));
	const setSort = (option: SortOption) => {
		table.setSorting([{ id: "placedAt", desc: option === "newest" }]);
		table.resetPageIndex();
	};
	const resetFilters = () => {
		setStatuses(defaultStatuses());
		setSort("oldest");
	};
	const [draftStatuses, setDraftStatuses] = useState<readonly OrderStatus[]>(statusFilter);
	const [draftSort, setDraftSort] = useState<SortOption>(sortOption);
	const [filterOpen, setFilterOpen] = useState(false);
	const isDesktop = useMediaQuery("(min-width: 768px)");
	const syncDraft = () => {
		setDraftStatuses(statusFilter);
		setDraftSort(sortOption);
	};
	const applyFilters = () => {
		setStatuses(draftStatuses);
		setSort(draftSort);
		setFilterOpen(false);
	};
	const rows = table.getRowModel().rows;
	const total = table.getRowCount();
	const lastPage = Math.max(0, table.getPageCount() - 1);
	const pageStart = Math.min(pageIndex, lastPage) * pageSize;
	const hasDefaultOpenFilter = statusFilter.length === 3 && !statusFilter.includes("collected");

	useLayoutEffect(() => {
		if (pageIndex > lastPage) table.setPageIndex(lastPage);
		if (focusedAction.current && !focusedAction.current.isConnected) {
			focusedAction.current = null;
			if (document.activeElement === document.body) {
				const trigger = Array.from(
					filterTriggers.current?.querySelectorAll<HTMLButtonElement>("[data-filter-trigger]") ?? [],
				).find((element) => element.offsetParent !== null);
				trigger?.focus();
			}
		}
	});

	return (
		<div
			className="flex flex-col gap-4"
			onFocusCapture={(event) => {
				focusedAction.current = event.target.matches("[data-order-action]") ? event.target : null;
			}}
			onBlurCapture={(event) => {
				if (event.relatedTarget || event.target.isConnected) focusedAction.current = null;
			}}
		>
			<FieldGroup role="search" aria-label="البحث في الطلبات وتصفيتها" className="flex-row items-end gap-3">
				<Field className="min-w-0 flex-1 gap-1 md:max-w-96">
					<FieldLabel htmlFor="staff-search" className="font-bold text-primary">البحث</FieldLabel>
					<InputGroup className="h-11 bg-card">
						<InputGroupInput
							id="staff-search"
							ref={searchInput}
							placeholder="رقم الطلب أو الاسم الأول"
							autoComplete="off"
							value={search}
							onChange={(event) => setFilter("orderNumber", event.target.value)}
						/>
						<InputGroupAddon>
							<Search aria-hidden="true" />
						</InputGroupAddon>
						{search && (
							<InputGroupAddon align="inline-end" className="py-0">
								<InputGroupButton
									size="icon-sm"
									className="size-10"
									aria-label="مسح البحث"
									onClick={() => {
										setFilter("orderNumber", "");
										searchInput.current?.focus();
									}}
								>
									<X aria-hidden="true" />
								</InputGroupButton>
							</InputGroupAddon>
						)}
					</InputGroup>
				</Field>
				<div ref={filterTriggers} className="flex shrink-0 items-center">
					{isDesktop ? (
						<Popover
							open={filterOpen}
							onOpenChange={(open) => {
								setFilterOpen(open);
								if (open) syncDraft();
							}}
						>
							<PopoverTrigger
								render={
									<Button
										type="button"
										variant="outline"
										className="h-11 min-w-11 gap-1 bg-card"
										aria-label={filterTriggerLabel}
										data-filter-trigger=""
									/>
								}
							>
								<SlidersHorizontal aria-hidden="true" data-icon="inline-start" />
								<span aria-hidden="true" className="text-sm font-extrabold tabular-nums">{formatNumber(statusFilter.length)}</span>
							</PopoverTrigger>
							<PopoverContent align="start" className="w-80 max-w-[calc(100vw-2rem)]">
								<PopoverHeader>
									<PopoverTitle className="text-base font-extrabold text-primary">تصفية وترتيب</PopoverTitle>
								</PopoverHeader>
								<FilterPanel
									idPrefix="staff-filter-desktop"
									statuses={draftStatuses}
									sort={draftSort}
									onStatusesChange={setDraftStatuses}
									onSortChange={setDraftSort}
									onReset={() => {
										setDraftStatuses(defaultStatuses());
										setDraftSort("oldest");
									}}
									onApply={applyFilters}
								/>
							</PopoverContent>
						</Popover>
					) : (
						<Drawer
							open={filterOpen}
							onOpenChange={(open) => {
								setFilterOpen(open);
								if (open) syncDraft();
							}}
						>
							<DrawerTrigger
								render={
									<Button
										type="button"
										variant="outline"
										className="h-11 min-w-11 gap-1 bg-card"
										aria-label={filterTriggerLabel}
										data-filter-trigger=""
									/>
								}
							>
								<SlidersHorizontal aria-hidden="true" data-icon="inline-start" />
								<span aria-hidden="true" className="text-sm font-extrabold tabular-nums">{formatNumber(statusFilter.length)}</span>
							</DrawerTrigger>
							<DrawerContent>
								<DrawerHeader className="text-start">
									<DrawerTitle className="text-lg font-extrabold text-primary">تصفية وترتيب</DrawerTitle>
									<DrawerDescription>اختر الحالات التي تريد عرضها، ثم حدد ترتيب وقت الطلب.</DrawerDescription>
								</DrawerHeader>
								<div className="min-h-0 flex-1 overflow-y-auto p-4">
									<FilterPanel
										idPrefix="staff-filter-mobile"
										statuses={draftStatuses}
										sort={draftSort}
										onStatusesChange={setDraftStatuses}
										onSortChange={setDraftSort}
										onReset={() => {
											setDraftStatuses(defaultStatuses());
											setDraftSort("oldest");
										}}
										onApply={applyFilters}
									/>
								</div>
							</DrawerContent>
						</Drawer>
					)}
				</div>
			</FieldGroup>

			<div className="min-w-0 rounded-lg border bg-card text-card-foreground">
				<Table role="table" aria-labelledby="staff-heading" className="max-md:block md:table-fixed">
					<TableHeader role="rowgroup" className="bg-secondary max-md:sr-only">
						{table.getHeaderGroups().map((group) => (
							<TableRow role="row" key={group.id} className="hover:bg-transparent">
								{group.headers.map((header) => (
									<TableHead
										key={header.id}
										role="columnheader"
										scope="col"
										aria-sort={header.id === "placedAt" ? (sortOption === "newest" ? "descending" : "ascending") : undefined}
										className={cn(
											"h-12 px-3 font-bold first:rounded-ss-lg last:rounded-se-lg lg:px-4",
											header.id === "cupQuantity" && "w-[13%]",
											header.id === "status" && "w-[8rem] lg:w-[17%]",
											header.id === "action" && "w-[9rem] lg:w-[19%]",
										)}
									>
										<table.FlexRender header={header} />
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody role="rowgroup" className="max-md:block">
						{rows.map((row) => (
							<TableRow
								key={row.id}
								role="row"
								className="border-border/50 hover:bg-transparent max-md:grid max-md:grid-cols-[minmax(0,1fr)_minmax(0,auto)] max-md:items-baseline max-md:gap-x-3 max-md:gap-y-1 max-md:p-3"
							>
								{row.getAllCells().map((cell) => {
									const className = cn("text-start wrap-anywhere whitespace-normal max-md:p-0 md:px-3 md:py-2 lg:px-4", mobileCells[cell.column.id]);
									const content = <table.FlexRender cell={cell} />;
									return cell.column.id === "orderNumber"
										? <TableHead key={cell.id} role="rowheader" scope="row" className={cn(className, "h-auto")}>{content}</TableHead>
										: <TableCell key={cell.id} role="cell" className={className}>{content}</TableCell>;
								})}
							</TableRow>
						))}
						{!rows.length && (
							<TableRow role="row" className="hover:bg-transparent max-md:block">
								<TableCell role="cell" colSpan={table.getAllLeafColumns().length} className="whitespace-normal max-md:block">
									{orders.length ? (
										statusFilter.length === 0 ? (
											<QueueNotice
												title="لم تحدد أي حالة"
												description="اختر حالة واحدة على الأقل لعرض الطلبات."
												action={
													<Button type="button" variant="outline" className="mt-1 min-h-11 bg-card" onClick={resetFilters}>
														استعادة الافتراضي
													</Button>
												}
											/>
										) : (
											<QueueNotice
												title={search.trim() || !hasDefaultOpenFilter ? "لا توجد طلبات مطابقة" : "لا توجد طلبات مفتوحة"}
												description="غيّر الحالة أو جرّب البحث برقم طلب أو اسم آخر."
											/>
										)
									) : (
										<QueueNotice title="لا توجد طلبات بعد" description="ستظهر الطلبات هنا فور إرسالها من صفحة الطلب المسبق." />
									)}
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
				<footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-3 py-2.5 lg:px-4">
					<p role="status" className="text-sm font-semibold text-muted-foreground tabular-nums">
						{total
							? `عرض ${formatNumber(pageStart + 1)} إلى ${formatNumber(Math.min(pageStart + pageSize, total))} من ${formatNumber(total)}`
							: "عرض ٠ من ٠"}
					</p>
					<nav aria-label="صفحات الطلبات" className="flex flex-wrap gap-2">
						<Button type="button" variant="outline" className="min-h-11 bg-card motion-reduce:transition-none" disabled={!table.getCanPreviousPage()} focusableWhenDisabled onClick={() => table.previousPage()}>
							<ChevronRight aria-hidden="true" data-icon="inline-start" />السابق
						</Button>
						<Button type="button" variant="outline" className="min-h-11 bg-card motion-reduce:transition-none" disabled={!table.getCanNextPage()} focusableWhenDisabled onClick={() => table.nextPage()}>
							التالي<ChevronLeft aria-hidden="true" data-icon="inline-end" />
						</Button>
					</nav>
				</footer>
			</div>
		</div>
	);
};

export const StaffQueue = () => {
	const { orders, isLoading, isCrashed } = useTrackingOrders();
	if (isLoading) return <p role="status" className="text-center text-sm text-muted-foreground">جارٍ تحميل الطلبات…</p>;
	if (isCrashed) {
		return (
			<div className="rounded-lg border bg-card">
				<QueueNotice title="تعذّر عرض الطلبات" description="تحقّق من إعدادات التخزين في المتصفح ثم أعد تحميل الصفحة." />
			</div>
		);
	}

	return <OrderBoard orders={orders} />;
};
