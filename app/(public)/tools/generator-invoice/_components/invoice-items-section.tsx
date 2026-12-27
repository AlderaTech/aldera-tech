"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FreeInvoiceInput } from "@/lib/validations/free-tools";

type InvoiceItemsSectionProps = {
  items: FreeInvoiceInput["items"];
  onUpdateItem: (
    id: string,
    patch: Partial<FreeInvoiceInput["items"][number]>
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
};

export function InvoiceItemsSection({
  items,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
}: InvoiceItemsSectionProps) {
  return (
    <div className="space-y-3 border-t border-[#DCE5F2] pt-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
          Rincian Item *
        </h2>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onAddItem}
          className="cursor-pointer rounded-full border-[#245FE5]/40 text-[#245FE5]"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Tambah Item
        </Button>
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="grid gap-2 rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-3 sm:grid-cols-12"
          >
            <div className="sm:col-span-6">
              <Input
                aria-label={`Deskripsi item ${idx + 1}`}
                placeholder="Nama produk / jasa *"
                value={item.description}
                onChange={(e) =>
                  onUpdateItem(item.id, { description: e.target.value })
                }
                className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                aria-label={`Jumlah item ${idx + 1}`}
                type="number"
                min={1}
                placeholder="Qty"
                value={item.quantity}
                onChange={(e) =>
                  onUpdateItem(item.id, {
                    quantity: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
              />
            </div>
            <div className="flex items-center gap-2 sm:col-span-4">
              <Input
                aria-label={`Harga satuan item ${idx + 1}`}
                type="number"
                min={0}
                placeholder="Harga (Rp)"
                value={item.unitPrice}
                onChange={(e) =>
                  onUpdateItem(item.id, {
                    unitPrice: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
              />
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Hapus item ${idx + 1}`}
                  className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-white text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
