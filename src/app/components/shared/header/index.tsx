import Link from "next/link";
import HeaderNavbar, { HeaderNavbarProps } from "./navbar";

export type HeaderProps = HeaderNavbarProps & {
    title: string;
}

export default function Header({ title, items }: HeaderProps) {
    return (
        <header className="w-full px-8 py-4 flex items-center gap-12 border-b ">
            <Link href="/">
                <h1 className="text-3xl font-bold hover:text-gray-500 transition-colors">
                    {title}
                </h1>
            </Link>
            <HeaderNavbar items={items} />
        </header>
    )
}

