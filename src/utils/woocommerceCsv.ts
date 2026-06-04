/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';
import { calculateProductPrice } from '../data/products';

export function generateWooCommerceCsv(products: Product[]): string {
  const headers = [
    "Type",
    "SKU",
    "Name",
    "Published",
    "Is featured?",
    "Visibility in catalog",
    "Short description",
    "Description",
    "In stock?",
    "Stock",
    "Regular price",
    "Tax class",
    "Parent",
    "Images",
    "Attribute 1 name",
    "Attribute 1 value(s)",
    "Attribute 1 visible",
    "Attribute 1 global",
    "Attribute 2 name",
    "Attribute 2 value(s)",
    "Attribute 2 visible",
    "Attribute 2 global",
    "Attribute 3 name",
    "Attribute 3 value(s)",
    "Attribute 3 visible",
    "Attribute 3 global"
  ];

  const rows: string[][] = [headers];

  products.forEach((product) => {
    const cleanDesc = product.description.replace(/"/g, '""');
    const parentSku = `50SB-${product.id.toUpperCase()}`;

    if (!product.isVariable) {
      // Simple product
      const row = [
        "simple",
        parentSku,
        product.name,
        "1",
        "0",
        "visible",
        `Luxury ${product.name}`,
        cleanDesc,
        "1",
        String(product.stockQty || 10),
        String(product.basePrice),
        "standard",
        "", // Parent
        product.image,
        "", "", "", "",
        "", "", "", "",
        "", "", "", ""
      ];
      rows.push(row);
    } else {
      // Variable product parent
      const mainLengthsStr = (product.lengths || []).join(", ");
      const mainQualitiesStr = (product.qualities || []).join(", ");
      const mainTexturesStr = (product.textures || []).join(", ");

      const parentRow = [
        "variable",
        parentSku,
        product.name,
        "1",
        "1",
        "visible",
        `Fully customizable luxury unit. ${product.includes || ''}`,
        cleanDesc,
        "1",
        "", // Stock handles by variations
        "", // Price handles by variations
        "standard",
        "", // Parent
        product.image,
        // Attribute 1 (Length)
        product.lengths ? "Length" : "",
        product.lengths ? mainLengthsStr : "",
        product.lengths ? "1" : "0",
        product.lengths ? "1" : "0",
        // Attribute 2 (Quality / Thickness)
        product.qualities ? "Hair Quality" : "",
        product.qualities ? mainQualitiesStr : "",
        product.qualities ? "1" : "0",
        product.qualities ? "1" : "0",
        // Attribute 3 (Texture)
        product.textures ? "Texture" : "",
        product.textures ? mainTexturesStr : "",
        product.textures ? "1" : "0",
        product.textures ? "1" : "0"
      ];
      rows.push(parentRow);

      // Generate a refined, representative matrix of variations to keep the CSV readable and high performance.
      // We will generate combinations of lengths and hair qualities which dominate pricing.
      const lengths = product.lengths || ["14\""];
      const qualities = product.qualities || ["Virgin Premium"];
      const textures = product.textures ? [product.textures[0]] : []; // Pick first texture as standard in CSV to avoid combo explosion

      lengths.forEach((len) => {
        qualities.forEach((qual) => {
          const varSku = `50SB-${product.id.toUpperCase()}-${len.replace(/[^a-zA-Z0-9]/g, '')}-${qual.substring(0, 3).toUpperCase()}`;
          const varPrice = calculateProductPrice(product, { length: len, quality: qual });

          const varRow = [
            "variation",
            varSku,
            `${product.name} - ${len} / ${qual}`,
            "1",
            "0",
            "visible",
            "", // Short desc
            "", // Desc
            "1",
            "100", // Stock
            String(varPrice),
            "standard",
            parentSku, // Parent SKU mapping!
            product.image,
            "Length",
            len,
            "", "", // visibility/global managed by parent
            "Hair Quality",
            qual,
            "", "",
            product.textures ? "Texture" : "",
            textures[0] || "",
            "", ""
          ];
          rows.push(varRow);
        });
      });
    }
  });

  return rows
    .map((row) =>
      row
        .map((val) => {
          if (val === undefined || val === null) return '""';
          const str = String(val);
          if (str.includes(",") || str.includes('"') || str.includes("\n")) {
            return `"${str.replace(/"/g, '""')}"`;
          }
          return str;
        })
        .join(",")
    )
    .join("\n");
}
