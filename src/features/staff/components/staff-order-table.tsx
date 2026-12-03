import {
	columnFilteringFeature,
	createColumnHelper,
	createFilteredRowModel,
	createPaginatedRowModel,
	createSortedRowModel,
	rowPaginationFeature,
	rowSortingFeature,
	sortFn_basic,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/features/orders-core/components/order-status-badge";
import { formatNumber } from "@/features/orders-core/format";
import { advanceOrder } from "@/features/orders-core/store";
import type { Order, OrderStatus } from "@/features/orders-core/schemas";

const actionLabels = {
	new: "بدء التحضير",
	preparing: "جاهز للاستلام",
	ready: "تأكيد التسليم",
};

const NextAction = ({ order }: { order: Order }) => {
	const [pending, setPending] = useState(false);
	const [failed, setFailed] = useState(false);
	const inFlight = useRef(false);

	if (order.status === "collected") {
		return <span className="max-md:sr-only text-muted-foreground">لا إجراء</span>;
	}

	const action = actionLabels[order.status];

	return (
		<div className="flex flex-col gap-2">
			<Button
				type="button"
				size="lg"
				className="min-h-11 w-full touch-manipulation whitespace-normal motion-reduce:transition-none md:max-w-44"
				aria-label={`${action} — ${order.orderNumber}`}
				aria-busy={pending || undefined}
				disabled={pending}
				focusableWhenDisabled
				data-order-action=""
				onKeyDown={(event) => {
					if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
				}}
				onClick={async (event) => {
					if (inFlight.current || event.detail > 1) return;
					inFlight.current = true;
					setPending(true);
					setFailed(false);
					const result = await advanceOrder(order.orderNumber, order.status);
					setFailed(result.kind === "unavailable");
					setPending(false);
					inFlight.current = false;
				}}
			>
				{action}
			</Button>
			{failed && <p role="alert" className="text-sm text-destructive">تعذّر تحديث الطلب. حاول مرة أخرى.</p>}
		</div>
	);
};

const orderDate = new Intl.DateTimeFormat("ar-EG", {
	day: "numeric",
	month: "short",
	hour: "numeric",
	minute: "2-digit",
});

const getOrderTime = ({ placedAt }: Order) =>
	placedAt !== undefined && Math.abs(placedAt) <= 8.64e15 ? placedAt : undefined;

const normalizeSearch = (text: string) =>
	text.trim().normalize("NFC").toLowerCase().replace(/[٠-٩۰-۹]/g, (digit) =>
		String(digit.charCodeAt(0) & 15),
	);

export const DEFAULT_STAFF_STATUSES = ["new", "preparing", "ready"] as const satisfies readonly OrderStatus[];

export type StaffStatusFilter = readonly OrderStatus[];

const features = tableFeatures({
	columnFilteringFeature,
	filteredRowModel: createFilteredRowModel(),
	rowSortingFeature,
	sortedRowModel: createSortedRowModel(),
	rowPaginationFeature,
	paginatedRowModel: createPaginatedRowModel(),
});

const column = createColumnHelper<typeof features, Order>();
const columns = column.columns([
	column.accessor("orderNumber", {
		header: "رقم الطلب",
		cell: ({ getValue }) => (
			<bdi dir="ltr" className="text-base font-extrabold text-primary tabular-nums">{getValue()}</bdi>
		),
		filterFn: (row, _id, value: string) => {
			const query = normalizeSearch(value);
			return normalizeSearch(row.original.orderNumber).includes(query) ||
				normalizeSearch(row.original.firstName).includes(query);
		},
	}),
	column.accessor(getOrderTime, {
		id: "placedAt",
		header: "وقت الطلب",
		sortFn: sortFn_basic,
		sortUndefined: "last",
		sortDescFirst: false,
		cell: ({ getValue }) => {
			const timestamp = getValue();
			return timestamp === undefined
				? <span>غير مسجّل</span>
				: <time dateTime={new Date(timestamp).toISOString()} className="tabular-nums">{orderDate.format(timestamp)}</time>;
		},
	}),
	column.accessor("firstName", {
		header: "الاسم الأول",
		cell: ({ getValue }) => <bdi>{getValue()}</bdi>,
	}),
	column.accessor("cupQuantity", {
		header: "عدد الأكواب",
		cell: ({ getValue }) => (
			<>
				<span aria-hidden="true" className="md:hidden">الأكواب: </span>
				<bdi className="tabular-nums">{formatNumber(getValue())}</bdi>
			</>
		),
	}),
	column.accessor("status", {
		header: "الحالة",
		cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
		filterFn: (row, _id, value: StaffStatusFilter) =>
			value.includes(row.original.status),
	}),
	column.display({
		id: "action",
		header: "الإجراء التالي",
		cell: ({ row }) => <NextAction order={row.original} />,
	}),
]);

export const useStaffOrderTable = (orders: readonly Order[]) => useTable({
	features,
	columns,
	data: orders,
	getRowId: (order) => order.orderNumber,
	autoResetPageIndex: false,
	initialState: {
		columnFilters: [{ id: "status", value: DEFAULT_STAFF_STATUSES }],
		sorting: [{ id: "placedAt", desc: false }],
		pagination: { pageIndex: 0, pageSize: 10 },
	},
});
