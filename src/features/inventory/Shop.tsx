"use client";
/**
 * Shop component
 * - DaisyUI UI that lists items and triggers purchase via `useShop`.
 * - Expects a catalog prop provided from game scene or page.
 */
import React, { memo } from "react";
import { useShop } from "@/features/inventory/hooks/useShop";
import type { ShopItem } from "@/features/inventory/types";

type Props = {
  activePlayerId: string | null;
  catalog: ShopItem[];
};

function ShopImpl({ activePlayerId, catalog }: Props) {
  const { buy, state } = useShop(activePlayerId);

  return (
    <div className="card bg-base-200 shadow">
      <div className="card-body">
        <h3 className="card-title">Shop</h3>
        {state.error ? (
          <div className="alert alert-error">
            <span>{state.error}</span>
          </div>
        ) : null}
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slot</th>
                <th>Rarity</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {catalog.map((it) => (
                <tr key={it.id}>
                  <td>{it.name}</td>
                  <td>{it.slot}</td>
                  <td>
                    <div className="badge badge-outline">{it.rarity}</div>
                  </td>
                  <td>{it.price}</td>
                  <td>
                    <button
                      aria-label={`buy-${it.id}`}
                      className={`btn btn-sm btn-primary ${state.busy ? "btn-disabled" : ""}`}
                      onClick={() => buy(it)}
                    >
                      Buy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export const Shop = memo(ShopImpl);


