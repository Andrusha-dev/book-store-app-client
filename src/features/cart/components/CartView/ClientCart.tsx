import {useCartStore} from "@/features/cart/store/cart.store";


export function ClientCart() {
    const items = useCartStore((store) => store.items);

    return (
        <section>
            {items.map((item, index) => (
                <div key={index}>
                    <span><b>Назва товару: </b>{item.productId}</span><br/>
                    <span><b>Кількість товару: </b>{item.quantity}</span>
                </div>
            ))}
        </section>
    );
}