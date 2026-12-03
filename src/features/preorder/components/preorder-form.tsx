"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { MIN_CUP_QUANTITY } from "@/features/orders-core/constants";
import { parseCupQuantity, parseFirstName } from "@/features/orders-core/parsing";
import { orderTotal } from "@/features/orders-core/pricing";
import { placeOrder } from "@/features/orders-core/store";
import { formatNumber } from "@/features/orders-core/format";
import { Price } from "@/features/orders-core/components/price";

const firstNameError = "أدخل اسمك الأول.";
const cupQuantityError = "أدخل عددًا صحيحًا من الأكواب، كوب واحد على الأقل.";
const storageError = "تعذّر حفظ الطلب. تأكّد من السماح بالتخزين في المتصفح وحاول مجددًا.";

const preorderSchema = z.object({
	firstName: z.string().refine((value) => parseFirstName(value) !== null, firstNameError),
	cupQuantity: z.string().refine((value) => parseCupQuantity(value) !== null, cupQuantityError),
});

const defaultQuantity = formatNumber(MIN_CUP_QUANTITY, false);

export const PreorderForm = () => {
	const router = useRouter();
	const [isNavigating, startNavigation] = useTransition();
	const {
		control,
		register,
		handleSubmit,
		setError,
		setFocus,
		setValue,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(preorderSchema),
		defaultValues: { firstName: "", cupQuantity: defaultQuantity },
		mode: "onTouched",
	});
	const quantity = parseCupQuantity(useWatch({ control, name: "cupQuantity" }));
	const nextQuantity = quantity === null ? MIN_CUP_QUANTITY : quantity + 1;
	const canIncrease = parseCupQuantity(String(nextQuantity)) !== null;
	const canDecrease = quantity !== null && quantity > MIN_CUP_QUANTITY;

	const updateQuantity = (next: number) => {
		setValue("cupQuantity", formatNumber(next, false), {
			shouldDirty: true,
			shouldValidate: true,
		});
	};

	const decreaseQuantity = () => {
		if (!canDecrease) return;
		const next = quantity - 1;
		if (next === MIN_CUP_QUANTITY) setFocus("cupQuantity");
		updateQuantity(next);
	};

	const submit: SubmitHandler<z.output<typeof preorderSchema>> = (values) => {
		if (isNavigating) return;

		const result = placeOrder(values);
		if (result.kind === "placed") {
			startNavigation(() => router.push(`/orders/${result.orderNumber}`));
		} else if (result.kind === "unavailable") {
			setError("root.storage", { message: storageError });
		} else {
			if (result.errors.firstName) {
				setError("firstName", { message: firstNameError }, { shouldFocus: true });
			}
			if (result.errors.cupQuantity) {
				setError("cupQuantity", { message: cupQuantityError }, {
					shouldFocus: !result.errors.firstName,
				});
			}
		}
	};

	return (
		<form
			aria-label="طلب مسبق"
			className="mx-auto flex w-[min(90%,34rem)] flex-col gap-4 pt-5 pb-8 max-md:[@media(max-height:640px)]:gap-2.5 max-md:[@media(max-height:640px)]:py-2 md:gap-5 md:pt-14 lg:pt-16"
			noValidate
			onSubmit={handleSubmit(submit)}
		>
			<FieldGroup className="gap-4 max-md:[@media(max-height:640px)]:gap-3 md:gap-5">
				<Field data-invalid={Boolean(errors.firstName)}>
					<FieldLabel htmlFor="first-name">الاسم الأول</FieldLabel>
					<Input
						{...register("firstName")}
						id="first-name"
						autoComplete="given-name"
						dir="auto"
						required
						aria-invalid={Boolean(errors.firstName)}
						aria-describedby={errors.firstName ? "first-name-error" : undefined}
						className="h-12 md:h-13"
					/>
					{errors.firstName && (
						<FieldError id="first-name-error" errors={[errors.firstName]} />
					)}
				</Field>
				<Field data-invalid={Boolean(errors.cupQuantity)}>
					<FieldLabel id="cup-quantity-label" htmlFor="cup-quantity">
						عدد الأكواب
					</FieldLabel>
					<InputGroup
						aria-labelledby="cup-quantity-label"
						className="h-auto max-w-56 has-disabled:bg-transparent has-disabled:opacity-100 has-[[data-slot=input-group-control]:focus-visible]:ring-0 [&_:is(button,input):focus-visible]:-outline-offset-3 [&_:is(button,input):focus-visible]:outline-2 [&_:is(button,input):focus-visible]:outline-solid [&_:is(button,input):focus-visible]:outline-ring"
					>
						<InputGroupAddon align="inline-start" className="relative p-0 text-primary has-[>button]:ms-0">
							<InputGroupButton
								size="icon-sm"
								variant="ghost"
								className="size-12 border-0 transition-colors focus-visible:ring-0 md:h-13"
								onClick={() => updateQuantity(nextQuantity)}
								disabled={!canIncrease}
								aria-label="زيادة عدد الأكواب"
							>
								<Plus aria-hidden="true" />
							</InputGroupButton>
							<Separator
								aria-hidden="true"
								orientation="vertical"
								className="pointer-events-none absolute inset-y-3 end-0 bg-[color-mix(in_oklab,var(--input)_40%,var(--background))] md:inset-y-3.5"
							/>
						</InputGroupAddon>
						<InputGroupInput
							{...register("cupQuantity")}
							id="cup-quantity"
							defaultValue={defaultQuantity}
							required
							inputMode="numeric"
							aria-invalid={Boolean(errors.cupQuantity)}
							aria-describedby={errors.cupQuantity ? "cup-quantity-error" : undefined}
							className="h-12 rounded-lg text-center text-[19px] leading-[1.2] font-[650] tabular-nums caret-primary md:h-13 md:text-[19px]"
						/>
						<InputGroupAddon align="inline-end" className="relative p-0 text-primary has-[>button]:me-0">
							<InputGroupButton
								size="icon-sm"
								variant="ghost"
								className="size-12 border-0 transition-colors focus-visible:ring-0 md:h-13"
								onClick={decreaseQuantity}
								disabled={!canDecrease}
								aria-label="تقليل عدد الأكواب"
							>
								<Minus aria-hidden="true" />
							</InputGroupButton>
							<Separator
								aria-hidden="true"
								orientation="vertical"
								className="pointer-events-none absolute inset-y-3 start-0 bg-[color-mix(in_oklab,var(--input)_40%,var(--background))] md:inset-y-3.5"
							/>
						</InputGroupAddon>
					</InputGroup>
					{errors.cupQuantity && (
						<FieldError id="cup-quantity-error" errors={[errors.cupQuantity]} />
					)}
				</Field>
			</FieldGroup>
			<div className="flex min-h-12 items-center justify-between gap-2 rounded-lg bg-secondary/70 px-4 py-2 text-lg font-bold">
				<span id="total-label">الإجمالي</span>
				<output aria-labelledby="total-label" className="min-w-0 tabular-nums wrap-anywhere [&_bdi]:whitespace-normal">
					{quantity === null ? "—" : <Price amount={orderTotal(quantity)} />}
				</output>
			</div>
			<Button
				type="submit"
				disabled={isSubmitting || isNavigating}
				size="lg"
				className="min-h-12 w-full md:min-h-14"
			>
				تأكيد الطلب
			</Button>
			{errors.root?.storage && (
				<FieldError errors={[errors.root.storage]} />
			)}
		</form>
	);
};
