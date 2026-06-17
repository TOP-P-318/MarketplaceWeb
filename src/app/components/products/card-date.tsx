export type ProductCardDateProps = {
    label: string;
    date: Date;
}

export default function ProductCardDate({ date, label }: ProductCardDateProps) {
    return <span className="text-end text-sm text-gray-500">{label}: {new Date(date).toLocaleString()}</span>;
}