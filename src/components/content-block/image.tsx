import style from "./image.module.scss";

type Props = {
	src: string | null;
	alt: string | null;
};

const Image = ({ src, alt }: Props) => {
	if (!src) {
		return null;
	}

	return <img className={style.image} src={src} alt={alt ?? ""} />;
};

export default Image;
