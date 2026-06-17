import { HeaderNavbarItemProps } from "@/app/components/shared/header/navbar-item";

export const title = "Marketplace";

export const navbarItem = {
    home: { href: "/", label: "Домой" },
    products: { href: "/products", label: "Товары" }
};

export const navbarItems: HeaderNavbarItemProps[] = [
    navbarItem.home, 
    navbarItem.products
];