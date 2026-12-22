import { describe, expect, it } from 'vitest';
import type { Product } from '@openfoodfacts/openfoodfacts-nodejs';

import { MAX_COMPARE_PRODUCTS, selectImportableProducts } from './compareStore';

function product(code: string): Product {
	return { code } as Product;
}

describe('selectImportableProducts', () => {
	it('keeps every product when the list fits', () => {
		const products = [product('1'), product('2')];
		expect(selectImportableProducts(products)).toEqual(products);
	});

	it('caps the list at MAX_COMPARE_PRODUCTS', () => {
		const products = ['1', '2', '3', '4', '5', '6'].map(product);
		const importable = selectImportableProducts(products);
		expect(importable).toHaveLength(MAX_COMPARE_PRODUCTS);
		expect(importable.map((p) => p.code)).toEqual(['1', '2', '3', '4']);
	});

	it('removes duplicates before applying the cap', () => {
		const products = ['1', '1', '2', '3', '4', '5'].map(product);
		expect(selectImportableProducts(products).map((p) => p.code)).toEqual(['1', '2', '3', '4']);
	});

	it('returns an empty list for no products', () => {
		expect(selectImportableProducts([])).toEqual([]);
	});
});
