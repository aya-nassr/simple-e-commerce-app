import { useMutation, useQueryClient } from '@tanstack/react-query';
import ProductsService from '../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { appRoutes } from '../../../../routes'
import { AuthComponentGuard } from '../../../auth/guards/auth-guard';
import './style.css';

export function ProductItem({
    title,
    price,
    img,
    id
}) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { mutateAsync: deleteProductService } = useMutation({
        mutationFn: async id => await ProductsService.delete(id)
    })

    const handleDelete = async () => {
        await deleteProductService(id)
        toast.success('Porduct deleted successfully')
        queryClient.invalidateQueries({
            queryKey: ['products'],
        })
    }

    const handleEdit = () => {
        navigate(`${appRoutes.products.form}?id=${id}`);
    }

    return (
        <div className="product-container">
            <img className="product-container-img" src={img} alt={title} />
            <p className="product-container-title">
                {title}
            </p>
            <p className="product-container-actions-price">
                {price}
            </p>
            <div className="product-container-actions">

                <button className="product-container-actions-button">
                    Add to cart
                </button>
                <AuthComponentGuard>
                    <button onClick={handleEdit} disabled={!id} className="product-container-actions-button">
                        Edit
                    </button>
                </AuthComponentGuard>
                <AuthComponentGuard>
                    <button onClick={handleDelete} disabled={!id} className="product-container-actions-button">
                        Delete
                    </button>
                </AuthComponentGuard>
            </div>
        </div>
    )
}