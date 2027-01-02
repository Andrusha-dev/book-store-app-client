import {CartResponseDto} from "@/shared/api/dto";
import {useCart} from "@/features/cart/hooks/useCart";
import {PageLoader} from "@/shared/components/ui/PageLoader";
import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";





export function ServerCart() {
    const {cart, isLoading, error} = useCart();

    if(isLoading) {
        return <PageLoader/>
    }

    if(error) {
        return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    }

    return (
        <section>
            {cart?.items.map((item, index) => (
                <div key={index}>
                    <span><b>Назва товару: </b>{item.product.name}</span><br/>
                    <span><b>Кількість товару: </b>{item.quantity}</span>
                </div>
            ))}
        </section>
    );
}