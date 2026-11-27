import styles from './Button.module.sass';

interface ButtonProps {
	children?: React.ReactNode;
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({ children, onClick }: ButtonProps) => (
	<button
		className={styles.button}
		onClick={onClick}>
		{children}
	</button>
);
