import Image from "next/image";
import { asset } from "@/lib/site";

type ButtonProps = {
  type?: 'button' | 'submit';
  title: string;
  icon?: string;
  variant: string;
  full?: boolean;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

const Button = ({ type = 'button', title, icon, variant, full, href, external, onClick }: ButtonProps) => {
  const className = `flexCenter gap-3 rounded-full border ${variant} ${full ? 'w-full' : ''}`;
  const content = (
    <>
      {icon && <Image src={icon} alt="" width={24} height={24} />}
      <span className="bold-16 whitespace-nowrap cursor-pointer">{title}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={asset(href)}
        className={className}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick}>
      {content}
    </button>
  )
}

export default Button
