import type { Product, SizeId } from "../data/products";
import { useBag } from "../store/bag";
import { useUI } from "../store/ui";

/** Adds to the bag and confirms with a toast that can open the bag. */
export function useAddToBag() {
  const add = useBag((state) => state.add);
  const showToast = useUI((state) => state.showToast);
  const open = useUI((state) => state.open);

  return (product: Product, size: SizeId = "standard", qty = 1) => {
    add(product.slug, size, qty);
    showToast(
      qty > 1 ? `Added ${qty} × ${product.name}` : `Added ${product.name}`,
      {
        label: "View bag",
        onAction: () => open("bag"),
      },
    );
  };
}
