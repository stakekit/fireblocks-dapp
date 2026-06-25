import { Box } from "../components/atoms/box";
import { DottedBackground } from "../components/molecules/dotted-background";
import { GradientContainer } from "../components/molecules/gradient-container";
import { Header } from "./header";
import {
	container,
	fixedContainer,
	layoutContainer,
	widgetContainer,
} from "./style.css";
import { Widget } from "./widget";
import { HelpModals } from "./widget/";

export const App = () => {
	return (
		<Box className={layoutContainer}>
			<Box className={container}>
				<DottedBackground />

				<Box className={fixedContainer}>
					<GradientContainer />
				</Box>

				<Box className={widgetContainer}>
					<Header />
					<Box data-rk="widget-wrapper">
						<Widget />
					</Box>
					<HelpModals />
				</Box>
			</Box>
		</Box>
	);
};
