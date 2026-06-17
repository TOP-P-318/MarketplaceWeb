import Link from "next/link";

export type HeaderNavbarItemProps = {
    href: string;
    label: string
}

export default function HeaderNavbarItem({ href, label }: HeaderNavbarItemProps) {
    return <Link href={href} className="text-xl font-medium text-gray-400 hover:text-gray-200 transition-colors">{label}</Link>;
}