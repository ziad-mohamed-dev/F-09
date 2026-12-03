import { type ReactNode } from "react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader } from "@/components/ui/empty";

export const TrackingNotice = ({ message, action }: { message: string; action?: ReactNode }) => (
	<Empty className="border bg-card">
		<EmptyHeader>
			<EmptyDescription>{message}</EmptyDescription>
		</EmptyHeader>
		{action && <EmptyContent>{action}</EmptyContent>}
	</Empty>
);

export const TrackingLoading = () => (
	<p role="status" className="text-sm text-muted-foreground">جارٍ تحميل الطلبات…</p>
);

export const TrackingStorageError = () => (
	<TrackingNotice message="تعذّر عرض الطلبات. تحقّق من إعدادات التخزين في المتصفح ثم أعد تحميل الصفحة." />
);
