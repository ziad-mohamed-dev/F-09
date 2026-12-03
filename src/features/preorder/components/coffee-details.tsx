import Image from "next/image";
import { Price } from "@/features/orders-core/components/price";
import { coffeeOfTheDay } from "@/features/orders-core/data";

export const CoffeeDetails = () => (
	<div className="text-center">
		<h1 className="text-[clamp(1.5rem,7.6vw,1.875rem)] leading-[1.34] font-extrabold text-primary md:text-[clamp(2rem,3.1vw,3.25rem)]">
			قهوة اليوم
		</h1>
		<Image
			src="/counter-wrap/heading-stroke.webp"
			alt=""
			aria-hidden="true"
			width={560}
			height={63}
			sizes="(min-width: 768px) 20vw, 40vw"
			className="mx-auto mt-2 w-[76%] h-auto md:mt-3"
		/>
		<div className="relative mx-auto mt-3 w-[76%]">
			<Image
				src="/counter-wrap/availability-paper.webp"
				alt=""
				aria-hidden="true"
				width={760}
				height={175}
				sizes="(min-width: 768px) 20vw, 40vw"
				className="h-auto w-full"
			/>
			<p className="absolute inset-0 grid place-items-center text-sm font-semibold md:text-base lg:text-lg">
				متوفّرة بكمية محدودة
			</p>
		</div>
		<p className="mt-3 text-lg leading-normal font-bold md:text-2xl">
			<Price amount={coffeeOfTheDay.pricePerCup} /> للكوب
			<span className="block text-sm font-semibold">
				سعر تجريبي
			</span>
		</p>
	</div>
);
