import RichText from "components/rich-text/rich-text";
import type { ContentBlockResource } from "lib/heyapi";

import Carousel from "./carousel";
import Checkboxes from "./checkboxes";
import Image from "./image";
import Instruction from "./instruction";
import Table from "./table";
import TitledBlock from "./titled-block";
import Video from "./video";

type Props = {
	block: ContentBlockResource;
};

const ContentBlock = ({ block }: Props) => {
	if (!block.title && !hasContent(block)) {
		return null;
	}

	switch (block.type) {
		case "Text":
			return (
				<TitledBlock title={block.title}>
					<RichText html={block.body} />
				</TitledBlock>
			);
		case "Image":
			return (
				<TitledBlock title={block.title}>
					<Image src={block.fileUrl} alt={block.imageAlt} />
				</TitledBlock>
			);
		case "Video":
			return (
				<TitledBlock title={block.title}>
					<Video
						fileUrl={block.fileUrl}
						videoUrl={block.videoUrl}
						title={block.title}
					/>
				</TitledBlock>
			);
		case "Table":
			return <Table block={block} />;
		case "Instruction":
			return <Instruction block={block} />;
		case "Checkboxes":
			return <Checkboxes block={block} />;
		case "Carousel":
			return <Carousel slides={block.slides} />;
	}
};

const hasContent = (block: ContentBlockResource) => {
	switch (block.type) {
		case "Text":
			return Boolean(block.body);
		case "Image":
			return Boolean(block.fileUrl);
		case "Video":
			return Boolean(block.fileUrl || block.videoUrl);
		case "Table":
			return Boolean(block.table?.columns.length);
		case "Instruction":
			return Boolean(block.body || block.fileUrl);
		case "Checkboxes":
			return Boolean(block.body || block.checkboxes?.length);
		case "Carousel":
			return block.slides.length > 0;
	}
};

export default ContentBlock;
