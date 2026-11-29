import styles from './Button.module.sass';

interface ButtonProps {
	children?: React.ReactNode;
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
	className?: string;
}

export const Button = ({ children, onClick, className }: ButtonProps) => (
	<button
		className={[styles.button, className].filter(Boolean).join(' ')}
		onClick={onClick}>
		{children}
	</button>
);
