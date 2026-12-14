import { Link, type LinkComponentProps } from "@tanstack/react-router";
import clsx from "clsx";
import Icon, { type IconName } from "components/icon/icon";

import style from "./nav-item.module.scss";

type Props = Pick<LinkComponentProps, "to" | "activeOptions"> & {
	/** A page outside this app, loaded by the browser instead of the router. */
	href?: string;
	icon?: IconName;
	label: string;
	hideLabelOnMobile?: boolean;
};

const NavItem = ({
	to,
	href,
	activeOptions,
	icon,
	label,
	hideLabelOnMobile = false,
}: Props) => {
	const content = (
		<>
			{icon && <Icon name={icon} />}
			<span
				className={clsx(style.label, hideLabelOnMobile && style.desktopOnly)}
			>
				{label}
			</span>
		</>
	);

	if (href) {
		return (
			<a href={href} className={style.item} aria-label={label}>
				{content}
			</a>
		);
	}

	return (
		<Link
			to={to}
			activeOptions={activeOptions}
			className={style.item}
			aria-label={label}
		>
			{content}
		</Link>
	);
};

export default NavItem;
