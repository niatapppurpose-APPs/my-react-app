import './index.css'

const Products = props => {
    const { productDetails } = props
    const { image, title, price, description, category } = productDetails

    return (
        <li className="product-item">
            <div className="product-card">
                <img src={image} alt={title} className="product-image" />
                <h1 className="product-title">{title}</h1>
                <p className="product-price">₹ {price}</p>
                <p className="product-description">{description}</p>
                <p className="product-category">{category}</p>
            </div>
        </li>
    )
}

export default Products
