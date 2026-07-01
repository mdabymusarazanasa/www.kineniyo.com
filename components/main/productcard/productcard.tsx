"use client";

// CSS
import "@/components/main/productcard/productcard.css"

interface ProductCardProps {
    img: string;
    name: string;
    onClick?: () => void;
}

export default function Productcard({
    img,
    name,
    onClick,
}: ProductCardProps) {
    return (
        <div className="productcard">
            <div className="productcard-img">
                <img className="img" src={img} alt="Product Image" />
            </div>
            <div className="productcard-div">
                <h3 className="productcard-name">
                    {name}
                </h3>
                <button className="productcard-btn"
                    onClick={onClick}
                >
                    <span className="productcard-btnspan">+</span>Add to Cart
                </button>
            </div>
        </div>
    )
}