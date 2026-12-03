import type { Metadata } from "next";
import Image from "next/image";
import { CoffeeDetails } from "@/features/preorder/components/coffee-details";
import { PreorderForm } from "@/features/preorder/components/preorder-form";

export const metadata: Metadata = {
	title: "قهوة اليوم",
	description: "اطلب قهوة اليوم مسبقًا من ركن.",
};

const PreorderPage = () => (
	<div className="grid flex-1 grid-rows-[auto_1fr] md:grid-rows-none md:grid-cols-2">
		<section
			aria-labelledby="coffee-title"
			className="relative bg-secondary min-h-[clamp(174px,48vw,240px)] md:min-h-auto"
		>
			<Image
				src="/counter-wrap/product-photo.webp"
				alt=""
				fill
				preload
				sizes="(min-width: 768px) 50vw, 100vw"
				className="object-cover object-[50%_61%] md:object-center"
			/>
			<div className="relative mr-auto ml-[3%] w-[54%] max-w-76 pt-4 pb-5 md:pt-14 lg:pt-16">
				<CoffeeDetails />
			</div>
		</section>
		<section aria-label="طلب مسبق" className="relative bg-background bg-[url('/counter-wrap/form-paper.webp')] bg-size-[460px_620px] bg-center bg-repeat">
			<Image
				src="/counter-wrap/paper-edge.webp"
				alt=""
				aria-hidden="true"
				width={58}
				height={1440}
				sizes="(min-width: 768px) 3vw"
				className="pointer-events-none absolute inset-y-0 -right-3 hidden h-full w-8 object-fill md:block"
			/>
			<PreorderForm />
		</section>
	</div>
);

export default PreorderPage;
