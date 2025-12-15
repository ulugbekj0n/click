export default function CartItem({ item, onRemove }) {
  return (
    <div className="cart-item">
      <img 
        src={item.image} 
        alt={item.title} 
        className="cart-item-image"
      />
      <div className="cart-item-details">
        <div className="cart-item-title">
          {item.title.substring(0, 40)}
          {item.title.length > 40 ? '...' : ''}
        </div>
        <div className="cart-item-price">
          ${item.price.toFixed(2)}
        </div>
      </div>
      <button 
        className="cart-item-remove"
        onClick={onRemove}
        aria-label={`Remove ${item.title}`}
      >
        Remove
      </button>
    </div>
  );
}