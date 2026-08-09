<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::pluck('id', 'name');

        $products = [
            // Tenda
            ['category' => 'Tenda', 'name' => 'Tenda Dome 2 Orang', 'price' => 450000, 'stock' => 10, 'type' => 'jual'],
            ['category' => 'Tenda', 'name' => 'Tenda Dome 4 Orang', 'price' => 750000, 'stock' => 8, 'type' => 'jual'],
            ['category' => 'Tenda', 'name' => 'Tenda Kap 3 Orang', 'price' => 350000, 'stock' => 5, 'type' => 'sewa'],
            ['category' => 'Tenda', 'name' => 'Flysheet Tenda', 'price' => 150000, 'stock' => 15, 'type' => 'jual'],

            // Carrier
            ['category' => 'Carrier', 'name' => 'Carrier 60L', 'price' => 550000, 'stock' => 12, 'type' => 'jual'],
            ['category' => 'Carrier', 'name' => 'Carrier 80L', 'price' => 700000, 'stock' => 10, 'type' => 'jual'],
            ['category' => 'Carrier', 'name' => 'Daypack 30L', 'price' => 250000, 'stock' => 20, 'type' => 'jual'],
            ['category' => 'Carrier', 'name' => 'Rain Cover Carrier', 'price' => 75000, 'stock' => 25, 'type' => 'jual'],

            // Sleeping Bag
            ['category' => 'Sleeping Bag', 'name' => 'Sleeping Bag Polar', 'price' => 200000, 'stock' => 15, 'type' => 'jual'],
            ['category' => 'Sleeping Bag', 'name' => 'Sleeping Bag Down', 'price' => 450000, 'stock' => 8, 'type' => 'jual'],
            ['category' => 'Sleeping Bag', 'name' => 'Sleeping Bag Liner', 'price' => 50000, 'stock' => 6, 'type' => 'sewa'],

            // Sepatu Gunung
            ['category' => 'Sepatu Gunung', 'name' => 'Sepatu Hiking Mid Cut', 'price' => 600000, 'stock' => 10, 'type' => 'jual'],
            ['category' => 'Sepatu Gunung', 'name' => 'Sepatu Trail Running', 'price' => 800000, 'stock' => 7, 'type' => 'jual'],
            ['category' => 'Sepatu Gunung', 'name' => 'Sandal Gunung', 'price' => 120000, 'stock' => 20, 'type' => 'jual'],

            // Kompor Camping
            ['category' => 'Kompor Camping', 'name' => 'Kompor Portable', 'price' => 180000, 'stock' => 12, 'type' => 'jual'],
            ['category' => 'Kompor Camping', 'name' => 'Gas Cartridge', 'price' => 35000, 'stock' => 50, 'type' => 'jual'],
            ['category' => 'Kompor Camping', 'name' => 'Cooking Set Mess', 'price' => 150000, 'stock' => 8, 'type' => 'sewa'],

            // Matras
            ['category' => 'Matras', 'name' => 'Matras Lipat', 'price' => 280000, 'stock' => 10, 'type' => 'jual'],
            ['category' => 'Matras', 'name' => 'Matras Tiup', 'price' => 350000, 'stock' => 8, 'type' => 'jual'],
            ['category' => 'Matras', 'name' => 'Matras Busa', 'price' => 100000, 'stock' => 12, 'type' => 'sewa'],
        ];

        foreach ($products as $product) {
            Product::create([
                'category_id' => $categories[$product['category']],
                'name' => $product['name'],
                'description' => ucfirst($product['type']) . ' ' . $product['name'] . ' berkualitas tinggi, cocok untuk kegiatan outdoor dan pendakian gunung.',
                'price' => $product['price'],
                'stock' => $product['stock'],
                'type' => $product['type'],
            ]);
        }
    }
}
