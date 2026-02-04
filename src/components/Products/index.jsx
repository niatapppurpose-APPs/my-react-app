const Products = props =>{
    const {productDetails} = props
    const {image,title,price,description,category} = productDetails
    return(
        <li>
            <div class="container">
                <h1>{title}</h1>
                <p>{price}</p>
                <p>{description}</p>
                <p>{category}</p>
                <img src={image}/>
            </div>
        </li>
    )
}
export default Products