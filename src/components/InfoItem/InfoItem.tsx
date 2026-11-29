import styles from './InfoItem.module.sass';

interface InfoItemProps {
	icon: React.ReactNode;
	text?: string | null;
	isLink?: boolean;
	// LinkURL?: string;
}

export const InfoItem = ({ icon, text, isLink }: InfoItemProps) => {
	const currentText = text || 'Not Available';
	let currentHref: string;
	return <div className={styles.infoItem}></div>;
};
