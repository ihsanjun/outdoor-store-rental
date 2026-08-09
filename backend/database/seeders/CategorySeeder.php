<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = ['Tenda', 'Carrier', 'Sleeping Bag', 'Sepatu Gunung', 'Kompor Camping', 'Matras'];

        foreach ($categories as $name) {
            Category::create(['name' => $name]);
        }
    }
}
