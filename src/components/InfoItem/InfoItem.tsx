import styles from './InfoItem.module.sass';

export interface InfoItemProps {
	icon: React.ReactNode;
	text?: string | null;
	isLink?: boolean;
}

export const InfoItem = ({ icon, text, isLink }: InfoItemProps) => {
	const currentText = text || 'Not Available';
	let currentHref: string = '';

	if (isLink && text) {
		currentHref = text.startsWith('http') ? text : `https://${text}`;
	}

	return (
		<div className={`${styles['info-item']}${text ? '' : ` ${styles['info-item--empty']}`}`}>
			<span className={styles['info-item__icon']}>{icon}</span>

			<div>
				{isLink && text ?
					<a
						href={currentHref}
						target='_blank'
						rel='noreferrer'
						className={styles['info-item__link']}>
						{currentText}
					</a>
				:	currentText}
			</div>
		</div>
	);
};
