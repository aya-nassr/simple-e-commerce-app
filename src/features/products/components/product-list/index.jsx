import { ProductItem } from "../product-item"
import { Loader } from '../../../../shared/components/loader';
import { useQuery } from "@tanstack/react-query";
import ProductsService from '../../services/api';
import './style.css'

export function ProductList() {
    const { isLoading, isError, error, data: products = [] } = useQuery({
        queryKey: ['products'],
        queryFn: async () => await ProductsService.getAll(),
    })

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Loader />
            </div>
        )
    }

    if (isError) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <p style={{ color: 'red', fontSize: '2rem' }}>{error.message}</p>
            </div>
        )
    }

    if (products.length === 0) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <p style={{ color: '#eee', fontSize: '2rem' }}>
                    No data found
                </p>
            </div>
        )
    }

    return (
        <div className="product-list-container">
            {products.map(p => (
                <ProductItem
                    key={p.id}
                    title={p.title} 
                    price={p.price} 
                    img={p.img}
                    id={p.id}
                />
            ))}
        </div>
    )
}