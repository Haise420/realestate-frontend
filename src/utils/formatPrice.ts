export function formatPrice(price: number) {
    return new Intl.NumberFormat("sr-RS").format(price);
}