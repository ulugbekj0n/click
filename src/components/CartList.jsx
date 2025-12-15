import CartItem from './CartItem';

export default function CartList({ items, onRemove }) {
  return items.map((item, index) => (
    <CartItem 
      key={`${item.id}-${index}`}
      item={item} 
      onRemove={() => onRemove(index)} 
    />
  ));
}