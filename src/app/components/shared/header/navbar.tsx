import HeaderNavbarItem, { HeaderNavbarItemProps } from "./navbar-item";

export type HeaderNavbarProps = {
    items: HeaderNavbarItemProps[];
}

export default function HeaderNavbar({ items }: HeaderNavbarProps) {
    return (
        <nav className="flex gap-4 items-center">
            {items.map((item) => <HeaderNavbarItem key={item.href} {...item} />)}
        </nav>
    );
} 